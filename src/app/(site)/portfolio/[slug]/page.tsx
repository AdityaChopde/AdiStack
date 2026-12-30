import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectLinks } from "@/components/cards";
import { Markdown } from "@/components/Markdown";
import { CTA } from "@/components/sections";
import { getProject } from "@/server/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const p = await getProject((await params).slug);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/portfolio/${p.slug}` } } : {};
}

export default async function Page({ params }: Props) {
  const p = await getProject((await params).slug);
  if (!p) notFound();
  return (
    <>
      <article className="wrap section max-w-4xl">
        <Link href="/portfolio" className="text-sm text-muted hover:text-accent">← All projects</Link>
        <p className="mt-8 text-xs font-bold uppercase tracking-widest text-accent">{p.category}{p.is_sample && " · Sample project"}</p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">{p.title}</h1>
        <p className="mt-5 text-lg text-muted">{p.summary}</p>
        {p.image && <img src={p.image} alt={`${p.title} thumbnail`} className="mt-10 aspect-[16/10] w-full rounded-3xl border border-line object-cover" />}
        <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
        <div className="mt-6 flex flex-wrap gap-3"><ProjectLinks p={p} /><Link href="/contact" className="btn-primary !px-4 !py-2">Build something similar</Link></div>
        <div className="mt-10"><Markdown text={p.body} /></div>
      </article>
      <CTA />
    </>
  );
}
