"use client";

import { ArrowDownAZ } from "lucide-react";
import { useMemo, useState } from "react";
import { opponents } from "@/data/opponents";
import type { FormatKey } from "@/data/types";
import { FormatTabs } from "./FormatTabs";

const formats: FormatKey[] = ["tests", "odis", "t20is", "ipl"];

export function OpponentExplorer() {
  const [format, setFormat] = useState<FormatKey>("odis");
  const [sort, setSort] = useState<"runs" | "average" | "strikeRate">("runs");
  const rows = useMemo(() => opponents.filter((item) => item.format === format).sort((a, b) => b[sort] - a[sort]), [format, sort]);

  return (
    <div className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-5">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <FormatTabs formats={formats} active={format} onChange={setFormat} />
        <label className="flex h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--glass)] px-4 text-sm text-[var(--text-muted)]">
          <ArrowDownAZ size={16} />
          <select value={sort} onChange={(event) => setSort(event.target.value as typeof sort)} className="bg-transparent text-[var(--text-strong)] outline-none">
            <option value="runs">Sort by runs</option>
            <option value="average">Sort by average</option>
            <option value="strikeRate">Sort by strike rate</option>
          </select>
        </label>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {rows.map((row) => (
          <article key={row.opponent} className="rounded-lg border border-[var(--line)] bg-[var(--glass)] p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-strong)]">{row.opponent}</h3>
                <p className="text-sm text-[var(--text-muted)]">Best innings {row.best}</p>
              </div>
              <p className="text-3xl font-semibold text-[var(--accent)]">{row.runs}</p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Metric label="Average" value={row.average} />
              <Metric label="Strike rate" value={row.strikeRate} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-md bg-[var(--track)] p-3">
      <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">{label}</p>
      <p className="font-semibold text-[var(--text-strong)]">{value}</p>
    </div>
  );
}
