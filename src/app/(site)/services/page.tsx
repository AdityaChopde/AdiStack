import { ServiceCard } from "@/components/cards";
import { CTA, Heading, Process } from "@/components/sections";
import { getServices } from "@/server/content";

export const metadata = { title: "Services", description: "Website, Android, iOS, desktop, backend, AI, UI/UX design and support services.", alternates: { canonical: "/services" } };

export default async function Page() {
  const services = await getServices();
  return (
    <>
      <section className="section">
        <div className="wrap">
          <Heading as="h1" eyebrow="Services" title="Software development services" text="Pick one service or let us handle the whole product." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{services.map((s) => <ServiceCard key={s.id} s={s} />)}</div>
        </div>
      </section>
      <Process />
      <CTA />
    </>
  );
}
