import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate } from "@/components/cards";
import { Markdown } from "@/components/Markdown";
import { CTA } from "@/components/sections";
import { getPost } from "@/server/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const p = await getPost((await params).slug);
  return p ? { title: p.title, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: "article", title: p.title, description: p.excerpt, images: "/og.png" } } : {};
}

export default async function Page({ params }: Props) {
  const p = await getPost((await params).slug);
  if (!p) notFound();
  return (
    <>
      <article className="wrap section max-w-3xl">
        <Link href="/blog" className="text-sm text-muted hover:text-accent">← All articles</Link>
        <p className="mt-8 text-xs font-bold uppercase tracking-widest text-accent">{p.category} · {formatDate(p.created_at)}</p>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">{p.title}</h1>
        <p className="my-6 text-lg text-muted">{p.excerpt}</p>
        <Markdown text={p.body} />
      </article>
      <CTA />
    </>
  );
}
