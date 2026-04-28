"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function ChartCard({ title, kicker, children }: { title: string; kicker?: string; children: ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.22)]"
    >
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          {kicker ? <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">{kicker}</p> : null}
          <h3 className="mt-1 text-xl font-semibold text-[var(--text-strong)]">{title}</h3>
        </div>
      </div>
      {children}
    </motion.section>
  );
}
