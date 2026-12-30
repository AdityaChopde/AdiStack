import { ProjectCard } from "@/components/cards";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { CTA, Heading } from "@/components/sections";
import { getProjects } from "@/server/content";

export const metadata = { title: "Portfolio", description: "Website, mobile, desktop, AI and backend projects.", alternates: { canonical: "/portfolio" } };

export default async function Page() {
  const projects = await getProjects();
  return (
    <>
      <section className="section">
        <div className="wrap">
          <Heading as="h1" eyebrow="Portfolio" title="Projects" text={projects.some((p) => p.is_sample) ? "Projects marked “Sample” are concepts that illustrate the kind of work we take on." : "Selected work."} />
          <PortfolioGrid items={projects.map((p) => ({ id: p.id, category: p.category, card: <ProjectCard p={p} /> }))} />
        </div>
      </section>
      <CTA />
    </>
  );
}
