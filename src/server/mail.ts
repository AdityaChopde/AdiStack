import "server-only";
import nodemailer from "nodemailer";
import type { InquiryInput } from "@/lib/validation";

export async function notifyInquiry(id: number, d: InquiryInput): Promise<"sent" | "failed" | "not configured"> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, NOTIFY_EMAIL } = process.env;
  if (!SMTP_HOST || !NOTIFY_EMAIL) return "not configured";
  try {
    const port = Number(SMTP_PORT ?? 587);
    const transport = nodemailer.createTransport({
      host: SMTP_HOST, port, secure: port === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
      connectionTimeout: 8000, socketTimeout: 8000,
    });
    await transport.sendMail({
      from: MAIL_FROM || SMTP_USER,
      to: NOTIFY_EMAIL,
      replyTo: d.email,
      subject: `New inquiry #${id}: ${d.platform} – ${d.full_name.replace(/[\r\n]/g, " ")}`,
      text: Object.entries(d).map(([k, v]) => `${k.replace("_", " ")}: ${v || "-"}`).join("\n"),
    });
    return "sent";
  } catch (e) {
    console.error("Inquiry email failed:", (e as Error).message);
    return "failed";
  }
}
