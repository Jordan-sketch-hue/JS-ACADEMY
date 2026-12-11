import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { signAdminToken, ADMIN_COOKIE } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  if (!email || !password) {
    return NextResponse.json({ error: 'Missing credentials' }, { status: 400 });
  }

  const sql = getDb();
  const [admin] = await sql`SELECT id, password_hash FROM admin_users WHERE email = ${email} LIMIT 1`;

  if (!admin) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  // Simple password check using bcryptjs-compatible hash stored in DB
  // In production, store bcrypt hashes via a one-time setup script
  const { compare } = await import('bcryptjs');
  const valid = await compare(password, admin.password_hash);

  if (!valid) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  const token = await signAdminToken(admin.id);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 8,
    path: '/',
  });
  return res;
}
