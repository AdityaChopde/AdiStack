import { NextResponse, after } from "next/server";
import { inquirySchema } from "@/lib/validation";
import { query } from "@/server/db";
import { clientIp, fail, limited, sameOrigin } from "@/server/http";
import { notifyInquiry } from "@/server/mail";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Cross-site request blocked", 403);
  if (limited(`inquiry:${clientIp(req)}`, 5, 10 * 60_000)) return fail("Too many requests. Please try again in a few minutes.", 429);
  const raw = await req.text();
  if (raw.length > 20_000) return fail("Request is too large", 413);
  let body: Record<string, unknown>;
  try { body = JSON.parse(raw) ?? {}; } catch { return fail("Invalid request", 400); }
  if (body.website) return NextResponse.json({ ok: true }, { status: 201 }); // honeypot: bots fill hidden fields

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success)
    return fail("Please fix the highlighted fields.", 422, Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));

  const d = parsed.data;
  try {
    const cols = Object.keys(d);
    const [{ id }] = await query<{ id: number }>(
      `INSERT INTO inquiries (${cols.join(",")}) VALUES (${cols.map((_, i) => `$${i + 1}`)}) RETURNING id`, Object.values(d));
    // The lead is saved first; email runs after the response so a slow mail server never loses or delays it.
    after(async () => {
      const status = await notifyInquiry(id, d);
      await query("UPDATE inquiries SET email_status=$1 WHERE id=$2", [status, id]);
    });
    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (e) {
    console.error(e);
    return fail("We could not save your request. Please try again or contact us directly.", 500);
  }
}
