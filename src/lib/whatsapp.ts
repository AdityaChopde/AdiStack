export function whatsappUrl(s: Record<string, string>) {
  const digits = (s.whatsapp ?? "").replace(/\D/g, "");
  if (digits.length < 8) return "";
  return `https://wa.me/${digits}?text=${encodeURIComponent(`Hello ${s.company_name}, I would like to discuss a project.`)}`;
}
