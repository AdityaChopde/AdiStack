import { NextResponse } from "next/server";
import { fail, guard } from "@/server/http";
import { deleteRow, isResource, parse, updateRow } from "@/server/resources";

type Ctx = { params: Promise<{ resource: string; id: string }> };

async function target(req: Request, { params }: Ctx) {
  const denied = await guard(req);
  if (denied) return { error: denied };
  const { resource, id } = await params;
  if (!isResource(resource) || !/^\d{1,9}$/.test(id)) return { error: fail("Not found", 404) };
  return { resource, id: Number(id) };
}

export async function PUT(req: Request, ctx: Ctx) {
  const t = await target(req, ctx);
  if ("error" in t) return t.error;
  const parsed = parse(t.resource, await req.json().catch(() => null));
  if (!parsed.success) return fail(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "), 422);
  try {
    const row = await updateRow(t.resource, t.id, parsed.data);
    return row ? NextResponse.json(row) : fail("Not found", 404);
  } catch (e) {
    if ((e as { code?: string }).code === "23505") return fail("That slug is already in use", 409);
    console.error(e);
    return fail("Could not save", 500);
  }
}

export async function DELETE(req: Request, ctx: Ctx) {
  const t = await target(req, ctx);
  if ("error" in t) return t.error;
  return (await deleteRow(t.resource, t.id)) ? NextResponse.json({ ok: true }) : fail("Not found", 404);
}
