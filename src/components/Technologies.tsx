import * as brands from "simple-icons";
import { getTechnologies } from "@/server/content";
import { TECH_CATEGORIES } from "@/lib/options";
import { Heading } from "./sections";
import { TechGrid } from "./TechGrid";

export async function Technologies({ as = "h2" }: { as?: "h1" | "h2" }) {
  const rows = await getTechnologies();
  // Only the paths actually used are sent to the browser.
  const items = rows.map((t) => ({ id: t.id, name: t.name, category: t.category, path: (brands as unknown as Record<string, { path: string } | undefined>)[t.icon]?.path ?? "" }));
  return (
    <section className="section">
      <div className="wrap">
        <Heading as={as} eyebrow="Technologies" title="The tools we build with." text="Filter by area to see what we use for each part of a product." />
        <TechGrid items={items} categories={[...TECH_CATEGORIES]} />
      </div>
    </section>
  );
}
