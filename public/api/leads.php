<?php
/**
 * Yeşil Vadi Evleri — Lead capture endpoint (shared hosting friendly)
 *
 * Accepts JSON POST from the landing page form, validates it, applies a
 * simple IP-based rate limit, and inserts the row into the `leads` table.
 *
 * Environment: reads DB credentials from ../leads-config.php (one folder
 * above public_html, so it's never web-accessible).
 *
 * Response shape mirrors the original Next.js /api/leads route:
 *   { ok: true }                       // success
 *   { ok: false, error: "..." }        // error
 *   { ok: false, error, issues: {...}} // validation error
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('X-Frame-Options: SAMEORIGIN');

// ---- GET = health check -----------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode(['ok' => true, 'service' => 'yesil-vadi-leads', 'version' => '1.0.0-php']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

// ---- Load config (one level above public_html) ------------------------
$configPath = __DIR__ . '/../../leads-config.php';
if (!is_file($configPath)) {
    // Fallback: in-tree config for initial deployment test
    $configPath = __DIR__ . '/leads-config.local.php';
}
if (!is_file($configPath)) {
    http_response_code(500);
    error_log('[leads.php] Missing leads-config.php');
    echo json_encode(['ok' => false, 'error' => 'Sunucu yapılandırması eksik.']);
    exit;
}
/** @var array{db_host:string,db_port:int,db_name:string,db_user:string,db_pass:string,rate_limit_max:int,rate_limit_window_ms:int} $config */
$config = require $configPath;

// ---- Read and decode body ---------------------------------------------
$raw = file_get_contents('php://input');
if ($raw === false || $raw === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Geçersiz istek.']);
    exit;
}
$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Geçersiz istek.']);
    exit;
}

// ---- Helpers -----------------------------------------------------------
function client_ip(): string
{
    if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        $parts = explode(',', $_SERVER['HTTP_X_FORWARDED_FOR']);
        return trim($parts[0]);
    }
    if (!empty($_SERVER['HTTP_X_REAL_IP'])) {
        return $_SERVER['HTTP_X_REAL_IP'];
    }
    return $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
}

function enum_or_default($value, array $allowed, string $default): string
{
    if (is_string($value) && in_array($value, $allowed, true)) {
        return $value;
    }
    return $default;
}

/**
 * Normalize Turkish cell phone to +905XXXXXXXXX.
 */
function normalize_phone(string $phone): string
{
    $digits = preg_replace('/\D/', '', $phone);
    if (str_starts_with($digits, '90')) return '+' . $digits;
    if (str_starts_with($digits, '0'))  return '+90' . substr($digits, 1);
    if (str_starts_with($digits, '5'))  return '+90' . $digits;
    return '+' . $digits;
}

function is_valid_tr_phone(string $phone): bool
{
    // Matches optional +90/90/0 prefix + 5XX + 7 digits, with optional separators.
    return (bool) preg_match(
        '/^(\+?90|0)?\s*5\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/',
        $phone
    );
}

function reject(int $code, string $error, array $issues = []): never
{
    http_response_code($code);
    $body = ['ok' => false, 'error' => $error];
    if ($issues) $body['issues'] = $issues;
    echo json_encode($body);
    exit;
}

// ---- DB connect --------------------------------------------------------
try {
    $dsn = sprintf(
        'mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4',
        $config['db_host'],
        $config['db_port'],
        $config['db_name']
    );
    $pdo = new PDO($dsn, $config['db_user'], $config['db_pass'], [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);
    $pdo->exec("SET time_zone = '+03:00'");
} catch (Throwable $e) {
    error_log('[leads.php] DB connect failed: ' . $e->getMessage());
    reject(500, 'Veritabanına bağlanılamadı. Lütfen daha sonra tekrar deneyiniz.');
}

// ---- 1) Rate limit -----------------------------------------------------
$ip           = client_ip();
$maxRequests  = (int) ($config['rate_limit_max'] ?? 10);
$windowMs     = (int) ($config['rate_limit_window_ms'] ?? 60000);
$now          = (int) (microtime(true) * 1000);
$windowStart  = $now - $windowMs;

try {
    // Clean old rows occasionally (1% chance) — shared hosting has no cron guarantee.
    if (random_int(1, 100) === 1) {
        $pdo->prepare('DELETE FROM rate_limit WHERE window_start < ?')
            ->execute([$windowStart]);
    }

    $stmt = $pdo->prepare('SELECT request_count, window_start FROM rate_limit WHERE ip_address = ?');
    $stmt->execute([$ip]);
    $row = $stmt->fetch();

    if (!$row || (int) $row['window_start'] < $windowStart) {
        $pdo->prepare(
            'INSERT INTO rate_limit (ip_address, request_count, window_start)
             VALUES (?, 1, ?)
             ON DUPLICATE KEY UPDATE request_count = 1, window_start = VALUES(window_start)'
        )->execute([$ip, $now]);
    } else {
        if ((int) $row['request_count'] >= $maxRequests) {
            reject(429, 'Çok fazla istek. Lütfen bir dakika sonra tekrar deneyiniz.');
        }
        $pdo->prepare('UPDATE rate_limit SET request_count = request_count + 1 WHERE ip_address = ?')
            ->execute([$ip]);
    }
} catch (Throwable $e) {
    error_log('[leads.php] Rate limit error: ' . $e->getMessage());
    // Fail-open on rate limit errors — don't block real users.
}

// ---- 2) Honeypot -------------------------------------------------------
if (!empty($data['website'])) {
    // Silently accept so the bot thinks it worked.
    echo json_encode(['ok' => true]);
    exit;
}

// ---- 3) Validation -----------------------------------------------------
$issues = [];

$fullName = trim((string) ($data['full_name'] ?? ''));
if (mb_strlen($fullName) < 2)   $issues['full_name'] = ['Ad soyad en az 2 karakter olmalıdır'];
if (mb_strlen($fullName) > 120) $issues['full_name'] = ['Ad soyad çok uzun'];

$phone = trim((string) ($data['phone'] ?? ''));
if (!is_valid_tr_phone($phone)) {
    $issues['phone'] = ['Geçerli bir Türkiye cep telefonu giriniz (05XX XXX XX XX)'];
}

$email = trim((string) ($data['email'] ?? ''));
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $issues['email'] = ['Geçerli bir e-posta adresi giriniz'];
}
if (mb_strlen($email) > 160) {
    $issues['email'] = ['E-posta adresi çok uzun'];
}

$unitType   = enum_or_default($data['unit_type']   ?? null, ['Tip3', 'Tip4', 'Tip5', 'Belirsiz'], 'Belirsiz');
$budget     = enum_or_default($data['budget_range']?? null, ['Goruseyim', 'Nakit', 'Taksit', 'Kredi', 'Belirsiz'], 'Belirsiz');
$buyerType  = enum_or_default($data['buyer_type']  ?? null, ['Genc_Cift', 'Buyuyen_Aile', 'Genis_Aile', 'Yatirimci', 'Gurbetci', 'Diger'], 'Diger');

$message = trim((string) ($data['message'] ?? ''));
if (mb_strlen($message) > 2000) {
    $issues['message'] = ['Mesaj çok uzun'];
}

$kvkk = !empty($data['kvkk_consent']);
if (!$kvkk) {
    $issues['kvkk_consent'] = ['KVKK aydınlatma metnini onaylamanız gerekmektedir'];
}

if ($issues) {
    reject(422, 'Form doğrulanamadı.', $issues);
}

// ---- 4) Insert ---------------------------------------------------------
try {
    $stmt = $pdo->prepare(
        'INSERT INTO leads (
            full_name, phone, email, unit_type, budget_range, buyer_type,
            message, kvkk_consent, source, utm_source, utm_medium, utm_campaign,
            ip_address, user_agent
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([
        $fullName,
        normalize_phone($phone),
        $email !== '' ? $email : null,
        $unitType,
        $budget,
        $buyerType,
        $message !== '' ? $message : null,
        $kvkk ? 1 : 0,
        isset($data['source']) && is_string($data['source']) ? substr($data['source'], 0, 80) : 'landing',
        isset($data['utm_source'])   && is_string($data['utm_source'])   ? substr($data['utm_source'], 0, 120)   : null,
        isset($data['utm_medium'])   && is_string($data['utm_medium'])   ? substr($data['utm_medium'], 0, 120)   : null,
        isset($data['utm_campaign']) && is_string($data['utm_campaign']) ? substr($data['utm_campaign'], 0, 120) : null,
        $ip,
        substr($_SERVER['HTTP_USER_AGENT'] ?? '', 0, 500),
    ]);

    http_response_code(201);
    echo json_encode(['ok' => true]);
} catch (Throwable $e) {
    error_log('[leads.php] Insert failed: ' . $e->getMessage());
    reject(500, 'Kayıt alınamadı. Lütfen bir süre sonra tekrar deneyiniz.');
}
