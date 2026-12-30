import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { COOKIE } from "@/server/auth";
import { fail, sameOrigin } from "@/server/http";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Cross-site request blocked", 403);
  (await cookies()).delete(COOKIE);
  return NextResponse.json({ ok: true });
}
