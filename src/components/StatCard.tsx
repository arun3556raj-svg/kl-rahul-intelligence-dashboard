"use client";

import { motion } from "framer-motion";
import type { StatMetric } from "@/data/types";
import { cn } from "@/lib/utils";
import { AnimatedCounter } from "./AnimatedCounter";

const toneAccent: Record<string, string> = {
  gold:    "var(--gold)",
  blue:    "#6dd3ff",
  green:   "#71e6a2",
  rose:    "#ff7a90",
  neutral: "var(--white)",
};

export function StatCard({
  metric,
  compact = false,
}: {
  metric: StatMetric;
  compact?: boolean;
}) {
  const accent = toneAccent[metric.tone ?? "neutral"];

  return (
    <motion.article
      whileHover={{ y: -3, boxShadow: `0 0 28px rgba(200,150,42,0.14)` }}
      transition={{ duration: 0.18 }}
      className={cn("kl-card group relative", compact ? "p-4" : "p-5")}
    >
      {/* Ambient glow spot */}
      <div
        className="absolute -right-4 -top-6 h-20 w-20 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-300"
        style={{ background: accent }}
      />

      <div className="relative">
        <p
          className="font-condensed text-xs font-semibold tracking-[0.22em] uppercase mb-3"
          style={{ color: "var(--muted)" }}
        >
          {metric.label}
        </p>

        <AnimatedCounter
          value={metric.value}
          prefix={metric.prefix}
          suffix={metric.suffix}
          className={cn(
            "font-display block leading-none",
            compact ? "text-3xl" : "text-5xl"
          )}
          style={{ color: accent }}
        />
      </div>
    </motion.article>
  );
}
