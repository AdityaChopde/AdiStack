"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [["/", "Home"], ["/services", "Services"], ["/technologies", "Technologies"], ["/portfolio", "Portfolio"], ["/blog", "Blog"], ["/about", "About"], ["/contact", "Contact"]];

export function Navbar({ name }: { name: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const items = links.map(([href, label]) => (
    <Link key={href} href={href} aria-current={active(href) ? "page" : undefined} onClick={() => setOpen(false)}
      className="rounded-full px-3 py-2 text-sm font-semibold text-muted transition hover:text-ink aria-[current=page]:text-accent">
      {label}
    </Link>
  ));
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition ${scrolled || open ? "border-line bg-bg/90 backdrop-blur-xl" : "border-transparent"}`}>
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold"><Logo />{name}</Link>
        <nav aria-label="Main" className="hidden items-center lg:flex">{items}</nav>
        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn-primary hidden !py-2.5 sm:inline-flex">Get a Quote</Link>
          <button className="grid size-11 cursor-pointer place-items-center rounded-full border border-line lg:hidden"
            onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="wrap flex flex-col gap-1 pb-6 lg:hidden">
          {items}
          <Link href="/contact" className="btn-primary mt-3">Get a Quote</Link>
        </nav>
      )}
    </header>
  );
}
