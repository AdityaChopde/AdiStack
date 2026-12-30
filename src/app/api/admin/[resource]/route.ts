import { NextResponse } from "next/server";
import { fail, guard } from "@/server/http";
import { createRow, isResource, listRows, parse } from "@/server/resources";
import { query } from "@/server/db";

type Ctx = { params: Promise<{ resource: string }> };

export async function GET(req: Request, { params }: Ctx) {
  const denied = await guard(req);
  if (denied) return denied;
  const { resource } = await params;
  if (resource === "settings") return NextResponse.json(await query("SELECT key, value FROM settings ORDER BY key"));
  if (!isResource(resource)) return fail("Not found", 404);
  return NextResponse.json(await listRows(resource));
}

export async function POST(req: Request, { params }: Ctx) {
  const denied = await guard(req);
  if (denied) return denied;
  const { resource } = await params;
  const body = await req.json().catch(() => null);

  if (resource === "settings") {
    if (!body || typeof body !== "object") return fail("Invalid request", 400);
    const known = new Set((await query<{ key: string }>("SELECT key FROM settings")).map((r) => r.key));
    for (const [k, v] of Object.entries(body))
      if (known.has(k) && typeof v === "string") await query("UPDATE settings SET value=$2 WHERE key=$1", [k, v.slice(0, 4000)]);
    return NextResponse.json({ ok: true });
  }

  if (!isResource(resource) || resource === "inquiries") return fail("Not found", 404);
  const parsed = parse(resource, body);
  if (!parsed.success) return fail(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "), 422);
  try {
    return NextResponse.json(await createRow(resource, parsed.data), { status: 201 });
  } catch (e) {
    if ((e as { code?: string }).code === "23505") return fail("That slug is already in use", 409);
    console.error(e);
    return fail("Could not save", 500);
  }
}
