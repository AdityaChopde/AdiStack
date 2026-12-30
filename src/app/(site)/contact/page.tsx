import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { Heading } from "@/components/sections";
import { getSettings } from "@/server/content";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = { title: "Contact and Get a Quote", description: "Tell us about your project and request a quote.", alternates: { canonical: "/contact" } };

export default async function Page() {
  const s = await getSettings();
  const wa = whatsappUrl(s);
  return (
    <section className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <Heading as="h1" eyebrow="Contact" title="Get a quote." text="Share a few details and we will reply with questions and next steps." />
          <ul className="space-y-4 text-sm">
            <li><a className="flex items-center gap-3 hover:text-accent" href={`mailto:${s.email}`}><Mail className="text-accent" aria-hidden />{s.email}</a></li>
            {s.phone && <li><a className="flex items-center gap-3 hover:text-accent" href={`tel:${s.phone.replace(/[^+\d]/g, "")}`}><Phone className="text-accent" aria-hidden />{s.phone}</a></li>}
            <li className="flex items-center gap-3"><MapPin className="text-accent" aria-hidden />{s.location}</li>
          </ul>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-8"><MessageCircle size={18} aria-hidden />Chat on WhatsApp</a>}
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}
