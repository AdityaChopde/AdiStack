import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Reveal";
import { getServices, getSettings } from "@/server/content";
import { whatsappUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic"; // admin edits show immediately

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const title = `${s.company_name} — Web, Mobile, AI & Custom Software Development`;
  return {
    title: { default: title, template: `%s | ${s.company_name}` },
    description: s.hero_subheading,
    openGraph: { title, description: s.hero_subheading, type: "website", siteName: s.company_name, images: "/og.png" },
    twitter: { card: "summary_large_image" },
  };
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [s, services] = await Promise.all([getSettings(), getServices()]);
  const wa = whatsappUrl(s);
  const jsonLd = { "@context": "https://schema.org", "@type": "ProfessionalService", name: s.company_name, description: s.hero_subheading, email: s.email, url: process.env.SITE_URL };
  return (
    <Motion>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style></noscript>
      <a href="#main" className="btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]">Skip to content</a>
      <Navbar name={s.company_name} />
      <main id="main" className="min-h-screen pt-20">{children}</main>
      <Footer settings={s} services={services} />
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
          className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-bg shadow-xl transition hover:scale-110">
          <MessageCircle aria-hidden />
        </a>
      )}
    </Motion>
  );
}
