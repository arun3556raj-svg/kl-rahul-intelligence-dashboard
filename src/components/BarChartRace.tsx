"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { barChartRace } from "@/data/barChartRace";
import type { FormatKey } from "@/data/types";
import { chartPalette, formatNumber } from "@/lib/utils";
import { FormatTabs } from "./FormatTabs";

const raceFormats: FormatKey[] = ["tests", "odis", "t20is", "ipl", "allInternational"];

export function BarChartRace() {
  const [format, setFormat] = useState<FormatKey>("allInternational");
  const [frameIndex, setFrameIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const frames = barChartRace[format];
  const frame = frames[frameIndex];

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setFrameIndex((current) => (current + 1) % frames.length);
    }, 1100);
    return () => window.clearInterval(id);
  }, [frames.length, playing]);

  const rows = useMemo(() => [...frame.values].sort((a, b) => b.runs - a.runs).slice(0, 6), [frame]);
  const max = Math.max(...rows.map((row) => row.runs));

  return (
    <div className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-5">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Run Race</p>
          <h3 className="mt-2 text-3xl font-semibold text-[var(--text-strong)]">Year-by-year run growth</h3>
        </div>
        <FormatTabs
          formats={raceFormats}
          active={format}
          onChange={(nextFormat) => {
            setFormat(nextFormat);
            setFrameIndex(0);
          }}
        />
      </div>
      <div className="mb-6 flex items-center gap-4">
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          className="grid h-12 w-12 place-items-center rounded-full bg-[var(--accent)] text-slate-950 shadow-lg shadow-amber-500/20"
          aria-label={playing ? "Pause race" : "Play race"}
          title={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <input
          type="range"
          min={0}
          max={frames.length - 1}
          value={frameIndex}
          onChange={(event) => setFrameIndex(Number(event.target.value))}
          className="w-full accent-amber-300"
          aria-label="Timeline scrubber"
        />
        <div className="min-w-20 text-right text-2xl font-semibold text-[var(--text-strong)]">{frame.year}</div>
      </div>
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {rows.map((row) => {
            const isRahul = row.player === "KL Rahul";
            return (
              <motion.div key={row.player} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className={isRahul ? "font-semibold text-[var(--accent)]" : "font-medium text-[var(--text-strong)]"}>{row.player}</span>
                  <span className="text-[var(--text-muted)]">{formatNumber(row.runs)}</span>
                </div>
                <div className="h-10 overflow-hidden rounded-md bg-[var(--track)]">
                  <motion.div
                    className="flex h-full items-center justify-end rounded-md pr-3 text-sm font-semibold text-slate-950"
                    style={{ background: isRahul ? chartPalette.gold : "linear-gradient(90deg, #6dd3ff, #71e6a2)" }}
                    initial={false}
                    animate={{ width: `${Math.max(8, (row.runs / max) * 100)}%` }}
                    transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    {row.team}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
