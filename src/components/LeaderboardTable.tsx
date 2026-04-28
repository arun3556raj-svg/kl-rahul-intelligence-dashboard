"use client";

import { motion } from "framer-motion";
import type { RankingRow } from "@/data/types";
import { formatNumber } from "@/lib/utils";

export function LeaderboardTable({ rows }: { rows: RankingRow[] }) {
  return (
    <div className="grid gap-3">
      {rows.map((row, index) => {
        const isRahul = row.player === "KL Rahul";
        return (
          <motion.div
            key={row.player}
            layout
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.035 }}
            className={
              isRahul
                ? "grid grid-cols-[auto_1fr] gap-4 rounded-lg border border-amber-300/50 bg-amber-300/12 p-4 shadow-[0_18px_60px_rgba(247,201,72,0.12)] md:grid-cols-[56px_1.3fr_repeat(6,0.55fr)]"
                : "grid grid-cols-[auto_1fr] gap-4 rounded-lg border border-[var(--line)] bg-[var(--glass)] p-4 md:grid-cols-[56px_1.3fr_repeat(6,0.55fr)]"
            }
          >
            <div className="text-2xl font-semibold text-[var(--accent)]">#{row.rank}</div>
            <div>
              <p className="font-semibold text-[var(--text-strong)]">{row.player}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">{row.team}</p>
            </div>
            {[
              ["Runs", formatNumber(row.runs)],
              ["Mat", row.matches],
              ["Avg", row.average],
              ["SR", row.strikeRate],
              ["100s", row.hundreds],
              ["50s", row.fifties],
            ].map(([label, value]) => (
              <div key={label} className="hidden md:block">
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{label}</p>
                <p className="mt-1 font-semibold text-[var(--text-strong)]">{value}</p>
              </div>
            ))}
            <div className="col-span-2 grid grid-cols-3 gap-3 md:hidden">
              <Mini label="Runs" value={formatNumber(row.runs)} />
              <Mini label="Avg" value={row.average} />
              <Mini label="SR" value={row.strikeRate} />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{label}</p>
      <p className="mt-1 font-semibold text-[var(--text-strong)]">{value}</p>
    </div>
  );
}
