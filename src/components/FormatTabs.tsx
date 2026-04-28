"use client";

import type { FormatKey } from "@/data/types";
import { cn } from "@/lib/utils";

const labels: Record<FormatKey, string> = {
  tests: "Tests",
  odis: "ODIs",
  t20is: "T20Is",
  ipl: "IPL",
  firstClass: "First-class",
  allInternational: "All intl.",
};

export function FormatTabs({
  formats,
  active,
  onChange,
}: {
  formats: FormatKey[];
  active: FormatKey;
  onChange: (format: FormatKey) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 rounded-full border border-[var(--line)] bg-[var(--glass)] p-1 backdrop-blur">
      {formats.map((format) => (
        <button
          key={format}
          type="button"
          onClick={() => onChange(format)}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-medium text-[var(--text-muted)] transition",
            active === format && "bg-[var(--accent)] text-slate-950 shadow-lg shadow-amber-500/20",
          )}
        >
          {labels[format]}
        </button>
      ))}
    </div>
  );
}
