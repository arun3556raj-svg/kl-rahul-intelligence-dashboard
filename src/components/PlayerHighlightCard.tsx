"use client";

import { Crown } from "lucide-react";
import { careerSummary } from "@/data/klRahulCareer";
import { AnimatedCounter } from "./AnimatedCounter";

export function PlayerHighlightCard() {
  return (
    <article className="relative overflow-hidden rounded-lg border border-amber-300/40 bg-amber-300/12 p-5">
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-300/20 blur-3xl" />
      <div className="relative flex items-start gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-amber-300 text-slate-950">
          <Crown size={20} />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-amber-200">Player focus</p>
          <h3 className="mt-2 text-2xl font-semibold text-[var(--text-strong)]">{careerSummary.player}</h3>
          <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">Role-fluid batter profile across opener, keeper-batter, and middle-order ODI stabilizer contexts.</p>
        </div>
      </div>
      <div className="relative mt-5 grid grid-cols-3 gap-3">
        <Mini label="Intl runs" value={careerSummary.totalInternationalRuns} />
        <Mini label="100s" value={careerSummary.hundreds} />
        <Mini label="50s" value={careerSummary.fifties} />
      </div>
    </article>
  );
}

function Mini({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md border border-amber-300/20 bg-black/10 p-3">
      <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">{label}</p>
      <AnimatedCounter value={value} className="mt-1 block text-xl font-semibold text-[var(--text-strong)]" />
    </div>
  );
}
