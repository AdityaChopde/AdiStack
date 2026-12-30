import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { ServiceIcon } from "@/components/cards";
import { CTA } from "@/components/sections";
import { getService } from "@/server/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const s = await getService((await params).slug);
  return s ? { title: s.title, description: s.summary, alternates: { canonical: `/services/${s.slug}` } } : {};
}

export default async function Page({ params }: Props) {
  const s = await getService((await params).slug);
  if (!s) notFound();
  return (
    <>
      <article className="wrap section max-w-4xl">
        <Link href="/services" className="text-sm text-muted hover:text-accent">← All services</Link>
        <div className="mt-8"><ServiceIcon name={s.icon} /></div>
        <h1 className="mt-5 text-4xl font-extrabold sm:text-6xl">{s.title}</h1>
        <p className="mt-6 text-lg text-muted">{s.description}</p>
        <h2 className="mt-12 text-2xl font-bold">What we deliver</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {s.features.map((f) => <li key={f} className="card flex items-center gap-3 !p-4"><Check aria-hidden className="text-accent" size={18} />{f}</li>)}
        </ul>
        <Link href="/contact" className="btn-primary mt-10">Discuss your project</Link>
      </article>
      <CTA />
    </>
  );
}
