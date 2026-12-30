"use client";
import { useState } from "react";
import { PROJECT_CATEGORIES } from "@/lib/options";

export function PortfolioGrid({ items }: { items: { id: number; category: string; card: React.ReactNode }[] }) {
  const [cat, setCat] = useState<string>("All");
  const shown = cat === "All" ? items : items.filter((i) => i.category === cat);
  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {["All", ...PROJECT_CATEGORIES].map((c) => <button key={c} className="chip-btn" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>
      {shown.length === 0 && <p className="card text-muted">No projects in this category yet.</p>}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => <div key={i.id} className="page-enter">{i.card}</div>)}
      </div>
    </>
  );
}
