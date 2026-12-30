import "server-only";
import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { query } from "./db";

export const COOKIE = "admin_session";

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error("AUTH_SECRET must be at least 32 characters");
  return new TextEncoder().encode(s);
}

// Changing the password changes the fingerprint, which signs out old sessions.
const fingerprint = (hash: string) => createHash("sha256").update(hash).digest("hex").slice(0, 16);

export async function createSession(id: number, passwordHash: string) {
  const token = await new SignJWT({ fp: fingerprint(passwordHash) })
    .setProtectedHeader({ alg: "HS256" }).setSubject(String(id)).setIssuedAt().setExpirationTime("8h").sign(secret());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "strict", path: "/", maxAge: 8 * 3600,
    secure: process.env.NODE_ENV === "production" && process.env.INSECURE_COOKIES !== "true",
  });
}

export async function getAdmin(): Promise<{ id: number; email: string } | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ["HS256"] });
    const [admin] = await query<{ id: number; email: string; password_hash: string }>("SELECT * FROM admins WHERE id=$1", [Number(payload.sub)]);
    return admin && fingerprint(admin.password_hash) === payload.fp ? { id: admin.id, email: admin.email } : null;
  } catch {
    return null;
  }
}
