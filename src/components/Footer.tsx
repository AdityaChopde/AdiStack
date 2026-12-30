import Link from "next/link";
import type { Service, Settings } from "@/server/content";
import { Logo } from "./Logo";

export function Footer({ settings: s, services }: { settings: Settings; services: Service[] }) {
  return (
    <footer className="border-t border-line bg-surface/50">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="flex items-center gap-2.5 font-display text-lg font-extrabold"><Logo />{s.company_name}</p>
          <p className="mt-4 text-sm text-muted">{s.tagline}. {s.location}</p>
        </div>
        <nav aria-label="Services">
          <h2 className="text-sm font-bold">Services</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {services.slice(0, 6).map((x) => <li key={x.id}><Link className="hover:text-accent" href={`/services/${x.slug}`}>{x.title}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="text-sm font-bold">Company</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {[["/about", "About"], ["/portfolio", "Portfolio"], ["/technologies", "Technologies"], ["/blog", "Blog"], ["/contact", "Contact"], ["/privacy", "Privacy"]].map(([h, l]) =>
              <li key={h}><Link className="hover:text-accent" href={h}>{l}</Link></li>)}
          </ul>
        </nav>
        <div className="text-sm text-muted">
          <h2 className="text-sm font-bold text-ink">Talk to us</h2>
          <a className="mt-4 block break-all hover:text-accent" href={`mailto:${s.email}`}>{s.email}</a>
          {s.phone && <a className="mt-2 block hover:text-accent" href={`tel:${s.phone.replace(/[^+\d]/g, "")}`}>{s.phone}</a>}
          <Link href="/contact" className="btn-primary mt-5">Start a project</Link>
        </div>
      </div>
      <p className="wrap border-t border-line py-6 text-xs text-muted">© {new Date().getFullYear()} {s.company_name}. All rights reserved.</p>
    </footer>
  );
}
