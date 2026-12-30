import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fail, guard } from "@/server/http";

// Type is decided by file contents, not by the name or header the browser sends. SVG is refused on purpose.
function sniff(b: Buffer) {
  if (b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return "png";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") return "webp";
  return null;
}

export async function POST(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const file = (await req.formData().catch(() => null))?.get("file");
  if (!(file instanceof File)) return fail("Choose an image", 400);
  if (file.size > 4 * 1024 * 1024) return fail("Image must be under 4 MB", 413);
  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = sniff(bytes);
  if (!ext) return fail("Only PNG, JPG or WebP images are allowed", 415);
  const name = `${randomUUID()}.${ext}`;
  const dir = join(process.cwd(), "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, name), bytes);
  return NextResponse.json({ url: `/uploads/${name}` }, { status: 201 });
}
