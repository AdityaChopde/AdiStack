import { getSettings } from "@/server/content";

export const metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

// Starter text: have it reviewed for the laws that apply to you before launch.
export default async function Page() {
  const s = await getSettings();
  return (
    <article className="wrap section max-w-3xl space-y-4 text-muted">
      <h1 className="text-4xl font-extrabold text-ink">Privacy</h1>
      <p>When you send a project request, {s.company_name} stores the details you enter (name, contact details, company and project information) so that we can reply and prepare a quote.</p>
      <p>We do not sell this information. It is processed by the hosting and email providers that run this website.</p>
      <p>To see, correct or delete your details, email <a className="text-accent" href={`mailto:${s.email}`}>{s.email}</a>.</p>
    </article>
  );
}
