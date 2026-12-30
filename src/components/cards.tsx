import Link from "next/link";
import { AppWindow, ArrowRight, Apple, Bot, Check, Code2, Globe, LifeBuoy, PenTool, Server, Smartphone } from "lucide-react";
import type { Post, Project, Service } from "@/server/content";

const icons = { globe: Globe, android: Smartphone, apple: Apple, desktop: AppWindow, server: Server, ai: Bot, design: PenTool, support: LifeBuoy, code: Code2 };
export const ServiceIcon = ({ name }: { name: string }) => {
  const I = icons[name as keyof typeof icons] ?? Code2;
  return <span className="grid size-12 place-items-center rounded-2xl bg-accent/12 text-accent ring-1 ring-accent/25"><I aria-hidden /></span>;
};

export function ServiceCard({ s }: { s: Service }) {
  return (
    <article className="card card-hover group flex h-full flex-col">
      <ServiceIcon name={s.icon} />
      <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
      <p className="mt-2 text-sm text-muted">{s.summary}</p>
      <ul className="mt-4 flex-1 space-y-1.5 text-sm">
        {s.features.map((f) => <li key={f} className="flex gap-2"><Check aria-hidden size={16} className="mt-0.5 shrink-0 text-accent" />{f}</li>)}
      </ul>
      <Link href={`/services/${s.slug}`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-accent after:absolute after:inset-0">
        Learn More<span className="sr-only"> about {s.title}</span>
        <ArrowRight aria-hidden size={16} className="transition group-hover:translate-x-1" />
      </Link>
    </article>
  );
}

export function ProjectLinks({ p }: { p: Project }) {
  return (
    <>
      {p.live_url
        ? <a className="btn-ghost !px-4 !py-2" href={p.live_url} target="_blank" rel="noopener noreferrer">Live Demo</a>
        : <button className="btn-ghost !px-4 !py-2" disabled title="No live demo published for this project">Live Demo</button>}
      {p.github_url && <a className="btn-ghost !px-4 !py-2" href={p.github_url} target="_blank" rel="noopener noreferrer">GitHub</a>}
    </>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden !p-0">
      <div className="relative aspect-[16/10] overflow-hidden bg-bg">
        {p.image && <img src={p.image} alt={`${p.title} thumbnail`} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />}
        {p.is_sample && <span className="chip absolute left-4 top-4 bg-bg/90 !text-accent">Sample project</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">{p.category}</p>
        <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted">{p.summary}</p>
        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link className="btn-primary !px-4 !py-2" href={`/portfolio/${p.slug}`}>View Details</Link>
          <ProjectLinks p={p} />
        </div>
      </div>
    </article>
  );
}

export const formatDate = (d: Date) => new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" }).format(d);

export function PostCard({ p }: { p: Post }) {
  return (
    <article className="card card-hover flex h-full flex-col">
      <p className="text-xs font-bold uppercase tracking-widest text-accent">{p.category}</p>
      <h3 className="mt-3 text-lg font-bold"><Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
      <p className="mt-2 flex-1 text-sm text-muted">{p.excerpt}</p>
      <p className="mt-5 text-xs text-muted">{formatDate(p.created_at)}</p>
    </article>
  );
}
