"use client";

import { motion } from "framer-motion";
import type { StatMetric } from "@/data/types";
import { cn } from "@/lib/utils";
import { AnimatedCounter } from "./AnimatedCounter";

const tones = {
  gold: "from-amber-300/25 to-amber-500/5 text-amber-200 ring-amber-300/30",
  blue: "from-sky-300/25 to-sky-500/5 text-sky-200 ring-sky-300/30",
  green: "from-emerald-300/25 to-emerald-500/5 text-emerald-200 ring-emerald-300/30",
  rose: "from-rose-300/25 to-rose-500/5 text-rose-200 ring-rose-300/30",
  neutral: "from-white/12 to-white/4 text-[var(--text-strong)] ring-white/15",
};

export function StatCard({ metric, compact = false }: { metric: StatMetric; compact?: boolean }) {
  return (
    <motion.article
      whileHover={{ y: -4, scale: 1.01 }}
      className={cn(
        "group relative overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--glass)] shadow-[0_18px_60px_rgba(0,0,0,0.18)] backdrop-blur",
        compact ? "p-4" : "p-5",
      )}
    >
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-80", tones[metric.tone ?? "neutral"])} />
      <div className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-white/10 blur-2xl transition group-hover:bg-white/20" />
      <div className="relative">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">{metric.label}</p>
        <AnimatedCounter
          value={metric.value}
          prefix={metric.prefix}
          suffix={metric.suffix}
          className={cn("mt-3 block font-semibold leading-none text-[var(--text-strong)]", compact ? "text-2xl" : "text-4xl")}
        />
      </div>
    </motion.article>
  );
}
