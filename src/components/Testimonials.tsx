"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Testimonial } from "@/server/content";

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  const t = items[i % items.length];
  const go = (d: number) => setI((i + d + items.length) % items.length);
  return (
    <div className="glass mx-auto max-w-3xl rounded-3xl p-7 sm:p-12" role="region" aria-roledescription="carousel" aria-label="Testimonials">
      <div aria-live="polite" className="min-h-72 sm:min-h-56">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure key={t.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            {t.is_demo && <p className="chip mb-4 !border-accent/50 !text-accent">Demo content – not a real client</p>}
            <div role="img" aria-label={`${t.rating} out of 5 stars`} className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={18} className={n <= t.rating ? "fill-accent text-accent" : "text-line"} />)}
            </div>
            <blockquote className="mt-5 text-lg sm:text-2xl">{t.feedback}</blockquote>
            <figcaption className="mt-6 text-sm"><b>{t.client_name}</b><span className="text-muted">{t.company && ` · ${t.company}`} · {t.project_type}</span></figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      {items.length > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-muted">{(i % items.length) + 1} / {items.length}</p>
          <div className="flex gap-2">
            <button className="btn-ghost !p-3" onClick={() => go(-1)} aria-label="Previous testimonial"><ChevronLeft size={18} /></button>
            <button className="btn-ghost !p-3" onClick={() => go(1)} aria-label="Next testimonial"><ChevronRight size={18} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
