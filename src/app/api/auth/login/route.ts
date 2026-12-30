import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createSession } from "@/server/auth";
import { query } from "@/server/db";
import { clientIp, fail, limited, sameOrigin } from "@/server/http";

const DUMMY = bcrypt.hashSync("not-a-real-password", 12);

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Cross-site request blocked", 403);
  if (limited(`login:${clientIp(req)}`, 8, 15 * 60_000)) return fail("Too many attempts. Wait 15 minutes.", 429);
  const body = await req.json().catch(() => null);
  const email = String(body?.email ?? "").trim().toLowerCase();
  const password = String(body?.password ?? "").slice(0, 200);
  const [admin] = await query<{ id: number; password_hash: string }>("SELECT * FROM admins WHERE email=$1", [email]);
  const ok = await bcrypt.compare(password, admin?.password_hash ?? DUMMY);
  if (!admin || !ok) return fail("Wrong email or password", 401);
  await createSession(admin.id, admin.password_hash);
  return NextResponse.json({ ok: true });
}
