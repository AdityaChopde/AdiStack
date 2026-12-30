import { Technologies } from "@/components/Technologies";
import { CTA } from "@/components/sections";

export const metadata = { title: "Technologies", description: "Frontend, mobile, backend, database, desktop, AI and tooling we work with.", alternates: { canonical: "/technologies" } };

export default function Page() {
  return (<><Technologies as="h1" /><CTA /></>);
}
