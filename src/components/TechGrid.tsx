"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export type TechItem = { id: number; name: string; category: string; path: string };

export function TechGrid({ items, categories }: { items: TechItem[]; categories: string[] }) {
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? items : items.filter((t) => t.category === cat);
  return (
    <>
      <div role="group" aria-label="Filter technologies" className="mb-8 flex flex-wrap gap-2">
        {["All", ...categories].map((c) => <button key={c} className="chip-btn" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <motion.ul layout className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((t) => (
            <motion.li layout key={t.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -6 }} className="card group flex flex-col items-center gap-3 !p-5 text-center hover:border-accent/60">
              {t.path
                ? <svg viewBox="0 0 24 24" aria-hidden className="size-9 fill-muted transition group-hover:fill-accent"><path d={t.path} /></svg>
                : <span aria-hidden className="grid size-9 place-items-center rounded-lg border border-line font-mono text-xs font-bold text-muted group-hover:text-accent">{t.name.slice(0, 2)}</span>}
              <span className="text-sm font-semibold">{t.name}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
