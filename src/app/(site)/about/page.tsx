import { Compass, HeartHandshake, Target } from "lucide-react";
import { CTA, Heading, Process, WhyUs } from "@/components/sections";
import { Reveal } from "@/components/Reveal";
import { getSettings } from "@/server/content";

export const metadata = { title: "About", description: "Our mission, expertise, approach and commitment.", alternates: { canonical: "/about" } };

export default async function Page() {
  const s = await getSettings();
  const skills = s.developer_skills.split(",").map((x) => x.trim()).filter(Boolean);
  return (
    <>
      <section className="section">
        <div className="wrap">
          <Heading as="h1" eyebrow="About us" title="We help businesses build digital products." text="Web, mobile, desktop, backend and AI development from one accountable team." />
          <div className="grid gap-5 md:grid-cols-3">
            {([[Target, "Our mission", s.mission], [Compass, "Our approach", s.approach], [HeartHandshake, "Our commitment", s.commitment]] as const).map(([I, t, d], i) => (
              <Reveal key={t} delay={i * 0.1}><div className="card card-hover h-full"><I className="text-accent" aria-hidden /><h2 className="mt-4 text-xl font-bold">{t}</h2><p className="mt-2 text-muted">{d}</p></div></Reveal>
            ))}
          </div>
          <Reveal className="card mt-10 grid gap-8 sm:!p-10 md:grid-cols-[auto_1fr]">
            <div aria-hidden className="grid size-32 place-items-center rounded-3xl bg-gradient-to-br from-accent to-amber-200 font-display text-4xl font-extrabold text-bg">
              {s.developer_name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{s.developer_name}</h2>
              <p className="text-accent">{s.developer_role}</p>
              <p className="mt-4 text-muted">{s.developer_bio}</p>
              <h3 className="mt-6 text-sm font-bold">Skills</h3>
              <ul className="mt-3 flex flex-wrap gap-2">{skills.map((k) => <li key={k} className="chip">{k}</li>)}</ul>
            </div>
          </Reveal>
        </div>
      </section>
      <WhyUs />
      <Process />
      <CTA />
    </>
  );
}
