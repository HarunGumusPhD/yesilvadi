import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { leadSchema, normalizePhone } from '@/lib/validation';
import { rateLimit } from '@/lib/rate-limit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function getClientIp(req: NextRequest): string {
  const xff = req.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  return req.headers.get('x-real-ip') ?? '0.0.0.0';
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);

  // 1) Rate limit
  const rl = await rateLimit(ip);
  if (!rl.allowed) {
    return NextResponse.json(
      { ok: false, error: 'Çok fazla istek. Lütfen bir dakika sonra tekrar deneyiniz.' },
      { status: 429 }
    );
  }

  // 2) Parse & validate
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Geçersiz istek.' }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Form doğrulanamadı.',
        issues: parsed.error.flatten().fieldErrors
      },
      { status: 422 }
    );
  }

  const data = parsed.data;

  // Honeypot check — bots will fill `website`
  if (data.website && data.website.length > 0) {
    // Silently accept (return 200) so the bot thinks it worked
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  // 3) Insert
  try {
    const ua = req.headers.get('user-agent') ?? null;
    const normalizedPhone = normalizePhone(data.phone);

    await query(
      `INSERT INTO leads (
        full_name, phone, email, unit_type, budget_range, buyer_type,
        message, kvkk_consent, source, utm_source, utm_medium, utm_campaign,
        ip_address, user_agent
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.full_name,
        normalizedPhone,
        data.email || null,
        data.unit_type,
        data.budget_range,
        data.buyer_type,
        data.message || null,
        data.kvkk_consent ? 1 : 0,
        data.source ?? 'landing',
        data.utm_source ?? null,
        data.utm_medium ?? null,
        data.utm_campaign ?? null,
        ip,
        ua
      ]
    );

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error('[leads API] DB insert failed:', err);
    return NextResponse.json(
      { ok: false, error: 'Kayıt alınamadı. Lütfen bir süre sonra tekrar deneyiniz.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ ok: true, service: 'yesil-vadi-leads', version: '1.0.0' });
}
