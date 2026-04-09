import { query } from './db';

const MAX = Number(process.env.RATE_LIMIT_MAX ?? 10);
const WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS ?? 60_000);

/**
 * Simple MySQL-backed sliding window rate limiter.
 * Returns { allowed: boolean, remaining: number }.
 */
export async function rateLimit(ip: string): Promise<{ allowed: boolean; remaining: number }> {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  try {
    // Upsert: if row exists and window is valid, increment; otherwise reset
    const rows = await query<{
      request_count: number;
      window_start: number;
    }>('SELECT request_count, window_start FROM rate_limit WHERE ip_address = ?', [ip]);

    if (rows.length === 0 || rows[0].window_start < windowStart) {
      await query(
        `INSERT INTO rate_limit (ip_address, request_count, window_start)
         VALUES (?, 1, ?)
         ON DUPLICATE KEY UPDATE request_count = 1, window_start = VALUES(window_start)`,
        [ip, now]
      );
      return { allowed: true, remaining: MAX - 1 };
    }

    const current = rows[0].request_count;
    if (current >= MAX) {
      return { allowed: false, remaining: 0 };
    }

    await query(
      'UPDATE rate_limit SET request_count = request_count + 1 WHERE ip_address = ?',
      [ip]
    );
    return { allowed: true, remaining: MAX - current - 1 };
  } catch (err) {
    // Fail-open: if DB errors, don't block the form (log server-side)
    console.error('[rate-limit] DB error, failing open:', err);
    return { allowed: true, remaining: MAX };
  }
}
