"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { partnerships } from "@/data/partnerships";
import type { FormatKey } from "@/data/types";
import { FormatTabs } from "./FormatTabs";

const formats: FormatKey[] = ["tests", "odis", "t20is", "ipl"];

export function PartnershipGraph() {
  const [format, setFormat] = useState<FormatKey>("odis");
  const rows = partnerships.filter((item) => item.format === format);

  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-5">
        <FormatTabs formats={formats} active={format} onChange={setFormat} />
        <div className="relative mt-8 aspect-square rounded-full border border-[var(--line)] bg-[radial-gradient(circle,rgba(247,201,72,0.12),transparent_62%)]">
          <div className="absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-amber-300/40 bg-amber-300/15 text-center font-semibold text-[var(--text-strong)]">
            KL Rahul
          </div>
          {rows.map((row, index) => {
            const angle = (index / Math.max(rows.length, 1)) * Math.PI * 2 - Math.PI / 2;
            const x = 50 + Math.cos(angle) * 34;
            const y = 50 + Math.sin(angle) * 34;
            return (
              <motion.div
                key={row.partner}
                initial={{ scale: 0.7, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                className="absolute grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[var(--line)] bg-[var(--glass-strong)] p-3 text-center text-sm font-medium text-[var(--text-strong)]"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                {row.partner}
              </motion.div>
            );
          })}
        </div>
      </div>
      <div className="grid gap-3">
        {rows.map((row) => (
          <article key={`${row.partner}-${row.match}`} className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-[var(--text-muted)]">{row.match} vs {row.opponent}</p>
                <h3 className="mt-1 text-xl font-semibold text-[var(--text-strong)]">{row.partner}</h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{row.venue}</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-semibold text-[var(--accent)]">{row.runs}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">stand</p>
              </div>
            </div>
            {row.contribution ? (
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--track)]">
                <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${Math.min(100, (row.contribution / row.runs) * 100)}%` }} />
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
