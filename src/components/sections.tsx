import Link from "next/link";
import { BadgeCheck, Clock, Cpu, LifeBuoy, MessagesSquare, MonitorSmartphone, ShieldCheck, Wallet } from "lucide-react";
import { Reveal } from "./Reveal";

export function Heading({ eyebrow, title, text, as: H = "h2" }: { eyebrow: string; title: string; text?: string; as?: "h1" | "h2" }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-accent"><span className="h-px w-8 bg-accent" />{eyebrow}</p>
      <H className="mt-4 text-3xl font-extrabold sm:text-5xl">{title}</H>
      {text && <p className="mt-4 text-muted sm:text-lg">{text}</p>}
    </Reveal>
  );
}

const reasons = [
  [Cpu, "Modern Technology", "Current, well-supported frameworks chosen to suit the job."],
  [BadgeCheck, "High-Quality Development", "Typed, reusable code that the next developer can read."],
  [MonitorSmartphone, "Responsive Design", "Layouts that work on phones, tablets and desktops."],
  [ShieldCheck, "Secure Applications", "Validation, safe authentication and least-privilege access."],
  [Clock, "Fast Delivery", "Short build cycles with working software early."],
  [MessagesSquare, "Transparent Communication", "Regular updates in plain language. No surprises."],
  [Wallet, "Affordable Solutions", "Scope matched to your budget, with priorities agreed first."],
  [LifeBuoy, "Long-Term Support", "Help with fixes and updates after launch."],
] as const;

export function WhyUs() {
  return (
    <section className="section bg-surface/40">
      <div className="wrap">
        <Heading eyebrow="Why choose us" title="Built with care, delivered with clarity." />
        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(([Icon, title, text]) => (
            <div key={title} className="group bg-bg p-7 transition hover:bg-surface">
              <Icon aria-hidden className="text-accent transition group-hover:scale-110" />
              <h3 className="mt-5 font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  ["Requirement Discussion", "We listen, ask questions and define what success looks like."],
  ["Planning and Strategy", "Scope, milestones, technology and estimate, agreed in writing."],
  ["UI/UX Design", "User flows and clickable prototypes for your approval."],
  ["Development", "Built in short cycles with regular demos."],
  ["Testing and Quality Assurance", "Checks across devices, edge cases and security basics."],
  ["Deployment", "Launch to servers or app stores with a rollback plan."],
  ["Maintenance and Support", "Monitoring, fixes and improvements as you grow."],
];

export function Process() {
  return (
    <section className="section">
      <div className="wrap">
        <Heading eyebrow="Our process" title="Seven clear steps from idea to launch." />
        <ol className="relative mx-auto max-w-4xl before:absolute before:inset-y-3 before:left-6 before:w-px before:bg-gradient-to-b before:from-accent before:via-line before:to-transparent md:before:left-1/2">
          {steps.map(([title, text], i) => (
            <li key={title} className={`relative mb-6 pl-16 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"}`}>
              <span className={`absolute left-0 top-4 grid size-12 place-items-center rounded-full border border-accent/50 bg-bg text-sm font-extrabold text-accent ${i % 2 ? "md:-left-6" : "md:left-auto md:-right-6"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <Reveal><div className="card card-hover"><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm text-muted">{text}</p></div></Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-accent/30 bg-gradient-to-br from-accent/25 via-surface to-surface p-8 text-center sm:p-16">
          <h2 className="text-3xl font-extrabold sm:text-5xl">Have a project in mind?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">Tell us what you want to build. We will reply with questions and a suggested next step.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-primary">Get a Quote</Link>
            <Link href="/portfolio" className="btn-ghost">Explore Our Work</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
