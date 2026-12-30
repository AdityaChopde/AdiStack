import Link from "next/link";
import { ArrowRight, Bot, Code2, Globe, Smartphone } from "lucide-react";
import { HeroVisual } from "@/components/HeroVisual";
import { PostCard, ProjectCard, ServiceCard } from "@/components/cards";
import { CTA, Heading, Process, WhyUs } from "@/components/sections";
import { Reveal } from "@/components/Reveal";
import { Technologies } from "@/components/Technologies";
import { Testimonials } from "@/components/Testimonials";
import { getPosts, getProjects, getServices, getSettings, getTestimonials } from "@/server/content";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [s, services, projects, testimonials, posts] = await Promise.all([getSettings(), getServices(), getProjects(), getTestimonials(), getPosts()]);
  const words = s.hero_headline.split(" ");
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="grid-bg absolute inset-0" />
        <div className="wrap relative grid items-center gap-10 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div className="page-enter">
            <p className="chip glass gap-2 !text-ink"><span className="size-2 rounded-full bg-accent shadow-[0_0_10px_#ff7138]" />{s.tagline}</p>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] sm:text-6xl xl:text-7xl">
              {words.slice(0, -3).join(" ")} <span className="gradient-text">{words.slice(-3).join(" ")}</span>
            </h1>
            <p className="mt-6 max-w-xl text-muted sm:text-lg">{s.hero_subheading}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Start Your Project <ArrowRight size={18} aria-hidden /></Link>
              <Link href="/portfolio" className="btn-ghost">Explore Our Work</Link>
            </div>
            <ul className="mt-10 grid max-w-lg grid-cols-2 gap-4 text-sm font-semibold">
              {([[Globe, "Web Development"], [Smartphone, "Mobile Applications"], [Code2, "Custom Software"], [Bot, "AI Solutions"]] as const).map(([I, label]) =>
                <li key={label} className="flex items-center gap-2.5"><I size={18} className="text-accent" aria-hidden />{label}</li>)}
            </ul>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Heading eyebrow="Services" title="Everything your product needs, under one roof." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((x, i) => <Reveal key={x.id} delay={(i % 4) * 0.08}><ServiceCard s={x} /></Reveal>)}
          </div>
        </div>
      </section>

      <Technologies />

      {projects.length > 0 && (
        <section className="section bg-surface/40">
          <div className="wrap">
            <Heading eyebrow="Portfolio" title="A look at what we can build." />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.slice(0, 3).map((p, i) => <Reveal key={p.id} delay={i * 0.1}><ProjectCard p={p} /></Reveal>)}
            </div>
            <Link href="/portfolio" className="btn-ghost mt-10">View all projects <ArrowRight size={16} aria-hidden /></Link>
          </div>
        </section>
      )}

      <WhyUs />
      <Process />

      {testimonials.length > 0 && (
        <section className="section bg-surface/40">
          <div className="wrap"><Heading eyebrow="Testimonials" title="What clients say." /><Testimonials items={testimonials} /></div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="section">
          <div className="wrap">
            <Heading eyebrow="Resources" title="From the blog." />
            <div className="grid gap-5 md:grid-cols-3">{posts.slice(0, 3).map((p) => <PostCard key={p.id} p={p} />)}</div>
            <Link href="/blog" className="btn-ghost mt-10">All articles</Link>
          </div>
        </section>
      )}
      <CTA />
    </>
  );
}
