import { NextResponse } from 'next/server';
import { contactSchema, extractFieldErrors } from '@/lib/contactSchema';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 3;
const MIN_FILL_MS = 1500;
const rateLimitStore = new Map<string, number[]>();

function getRetryAfterSeconds(ip: string): number {
  const now = Date.now();
  const recent = (rateLimitStore.get(ip) ?? []).filter((ts) => now - ts < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    rateLimitStore.set(ip, recent);
    return Math.ceil((WINDOW_MS - (now - recent[0])) / 1000);
  }

  recent.push(now);
  rateLimitStore.set(ip, recent);

  if (rateLimitStore.size > 5000) {
    for (const [key, timestamps] of rateLimitStore) {
      if (timestamps.every((ts) => now - ts >= WINDOW_MS)) {
        rateLimitStore.delete(key);
      }
    }
  }

  return 0;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip') ?? 'unknown';
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ ok: false, error: 'Request blocked.' }, { status: 403 });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: extractFieldErrors(parsed.error) },
      { status: 422 }
    );
  }

  const { name, email, message, website, elapsed } = parsed.data;

  // Honeypot and minimum fill time check: return silent success so bots do not adapt.
  if (
    (typeof website === 'string' && website.trim().length > 0) ||
    (typeof elapsed === 'number' && elapsed < MIN_FILL_MS)
  ) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const retryAfter = getRetryAfterSeconds(getClientIp(request));
  if (retryAfter > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many messages. Try again in ${Math.ceil(retryAfter / 60)} minute(s) or email me directly.`,
      },
      {
        status: 429,
        headers: { 'Retry-After': String(retryAfter) },
      }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>';

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      { ok: false, error: 'The contact form is not configured yet. Please email me directly.' },
      { status: 503 }
    );
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!response.ok) {
      throw new Error(`Resend API error ${response.status}`);
    }

    return NextResponse.json(
      { ok: true },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Could not send your message. Please email me directly.' },
      { status: 502 }
    );
  }
}
