"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Bot, Cloud, Smartphone } from "lucide-react";

const code: [string, string][][] = [
  [["const ", "text-accent"], ["product", "text-ink"], [" = await ", "text-accent"], ["build", "text-amber-200"], ["({", "text-muted"]],
  [["  idea", "text-sky-300"], [": yourIdea,", "text-muted"]],
  [["  platforms", "text-sky-300"], [": ['web', 'mobile'],", "text-muted"]],
  [["  quality", "text-sky-300"], [": 'production',", "text-muted"]],
  [["});", "text-muted"]],
  [["await ", "text-accent"], ["product", "text-ink"], [".", "text-muted"], ["launch", "text-amber-200"], ["();", "text-muted"]],
];

export function HeroVisual() {
  const still = useReducedMotion();
  const float = (d: number) => (still ? {} : { animate: { y: [0, -12, 0] }, transition: { duration: 5, repeat: Infinity, delay: d, ease: "easeInOut" as const } });
  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <div className="absolute inset-[12%] rounded-full bg-accent/25 blur-[90px]" />
      {[0, 1].map((i) => (
        <motion.div key={i} className="absolute rounded-full border border-dashed border-accent/25" style={{ inset: `${i * 11}%` }}
          animate={still ? {} : { rotate: i ? -360 : 360 }} transition={{ duration: 60 - i * 20, repeat: Infinity, ease: "linear" }}>
          <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_20px_#ff7138]" />
        </motion.div>
      ))}
      <motion.div {...float(0)} className="absolute left-[4%] right-[4%] top-[24%] rounded-2xl border border-white/10 bg-surface/95 backdrop-blur-xl p-4 shadow-2xl sm:p-6">
        <div className="mb-4 flex gap-1.5">{["bg-accent", "bg-amber-300", "bg-emerald-400"].map((c) => <span key={c} className={`size-2.5 rounded-full ${c}`} />)}</div>
        <pre className="overflow-hidden font-mono text-[11px] leading-6 sm:text-sm sm:leading-7">
          {code.map((line, i) => (
            <motion.div key={i} data-reveal initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.2 }}>
              {line.map(([t, c], j) => <span key={j} className={c}>{t}</span>)}
            </motion.div>
          ))}
        </pre>
      </motion.div>
      {[[Smartphone, "Mobile", "right-0 top-[8%]", 1], [Bot, "AI", "left-0 bottom-[9%]", 2], [Cloud, "Cloud", "right-[8%] bottom-[5%]", 0.5]].map(([Icon, label, pos, d]) => {
        const I = Icon as typeof Bot;
        return (
          <motion.div key={label as string} {...float(d as number)} className={`glass absolute flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold ${pos}`}>
            <I size={18} className="text-accent" /> {label as string}
          </motion.div>
        );
      })}
    </div>
  );
}
