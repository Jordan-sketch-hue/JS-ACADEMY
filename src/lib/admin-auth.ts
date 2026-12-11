/**
 * Cookie-based admin session using HMAC-SHA256 (jose).
 * No external auth service required — just ADMIN_PASSWORD + ADMIN_SESSION_SECRET in env.
 */
import { SignJWT, jwtVerify } from "jose";

const COOKIE = "ecopest_admin";
const ALG = "HS256";
const TTL = 60 * 60 * 8; // 8 hours

function secret() {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (!s) throw new Error("ADMIN_SESSION_SECRET is not set.");
  return new TextEncoder().encode(s);
}

export async function createSessionToken(): Promise<string> {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime(`${TTL}s`)
    .sign(await secret());
}

export async function verifySessionToken(token: string): Promise<boolean> {
  try {
    await jwtVerify(token, await secret());
    return true;
  } catch {
    return false;
  }
}

export function cookieOptions() {
  return {
    httpOnly: true,
    secure: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: TTL,
  };
}

export { COOKIE };
