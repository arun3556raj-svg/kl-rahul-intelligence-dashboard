"use client";

import { useMemo, useState } from "react";
import { wagonWheelMock } from "@/data/wagonWheelMock";
import type { FormatKey, WagonShot } from "@/data/types";
import { FormatTabs } from "./FormatTabs";

const runColors: Record<WagonShot["runs"], string> = {
  1: "#6dd3ff",
  2: "#71e6a2",
  3: "#b7f7ff",
  4: "#f7c948",
  6: "#ff7a90",
};

const formats: FormatKey[] = ["tests", "odis", "t20is", "ipl"];

export function WagonWheel() {
  const [format, setFormat] = useState<FormatKey>("ipl");
  const [shotType, setShotType] = useState<"all" | WagonShot["runs"]>("all");
  const [opposition, setOpposition] = useState("All");

  const oppositions = ["All", ...Array.from(new Set(wagonWheelMock.map((shot) => shot.opposition)))];
  const shots = useMemo(
    () =>
      wagonWheelMock.filter(
        (shot) =>
          shot.format === format &&
          (shotType === "all" || shot.runs === shotType) &&
          (opposition === "All" || shot.opposition === opposition),
      ),
    [format, opposition, shotType],
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <div className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-5">
        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <FormatTabs formats={formats} active={format} onChange={setFormat} />
          <div className="flex flex-wrap gap-2">
            {(["all", 1, 2, 4, 6] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setShotType(type)}
                className={`rounded-full border px-3 py-2 text-sm transition ${
                  shotType === type ? "border-amber-300 bg-amber-300 text-slate-950" : "border-[var(--line)] bg-[var(--glass)] text-[var(--text-muted)]"
                }`}
              >
                {type === "all" ? "All shots" : `${type}s`}
              </button>
            ))}
          </div>
        </div>
        <svg viewBox="0 0 520 520" className="mx-auto aspect-square w-full max-w-[620px]">
          <defs>
            <radialGradient id="fieldGlow">
              <stop offset="0%" stopColor="rgba(247,201,72,0.20)" />
              <stop offset="70%" stopColor="rgba(109,211,255,0.06)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
          </defs>
          <circle cx="260" cy="260" r="238" fill="url(#fieldGlow)" stroke="var(--line)" strokeWidth="1" />
          {[80, 140, 200].map((radius) => (
            <circle key={radius} cx="260" cy="260" r={radius} fill="none" stroke="var(--line)" strokeDasharray="6 10" />
          ))}
          <rect x="238" y="178" width="44" height="164" rx="18" fill="rgba(247,201,72,0.12)" stroke="rgba(247,201,72,0.4)" />
          <line x1="260" y1="20" x2="260" y2="500" stroke="var(--line)" strokeWidth="1" />
          <line x1="20" y1="260" x2="500" y2="260" stroke="var(--line)" strokeWidth="1" />
          {shots.map((shot) => {
            const radians = (shot.angle - 90) * (Math.PI / 180);
            const length = 90 + shot.distance * 1.55;
            const x = 260 + Math.cos(radians) * length;
            const y = 260 + Math.sin(radians) * length;
            return (
              <g key={shot.id}>
                <line x1="260" y1="260" x2={x} y2={y} stroke={runColors[shot.runs]} strokeWidth={shot.runs === 6 ? 3.2 : shot.runs === 4 ? 2.4 : 1.3} strokeLinecap="round" opacity="0.86" />
                <circle cx={x} cy={y} r={shot.runs === 6 ? 4.5 : 3} fill={runColors[shot.runs]} opacity="0.9" />
              </g>
            );
          })}
        </svg>
      </div>
      <aside className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Shot filter</p>
        <h3 className="mt-2 text-2xl font-semibold text-[var(--text-strong)]">Reusable wagon-wheel model</h3>
        <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">Mock radial shots are stored as typed angle, distance, format, opposition, and run value records for real data replacement later.</p>
        <label className="mt-6 block text-sm font-medium text-[var(--text-muted)]">
          Opposition
          <select
            value={opposition}
            onChange={(event) => setOpposition(event.target.value)}
            className="mt-2 w-full rounded-md border border-[var(--line)] bg-[var(--glass)] px-3 py-3 text-[var(--text-strong)] outline-none"
          >
            {oppositions.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {([1, 2, 4, 6] as const).map((run) => (
            <div key={run} className="rounded-md border border-[var(--line)] bg-[var(--glass)] p-3">
              <div className="mb-2 h-1 w-10 rounded-full" style={{ background: runColors[run] }} />
              <p className="text-sm text-[var(--text-muted)]">{run}-run shots</p>
              <p className="text-xl font-semibold text-[var(--text-strong)]">{shots.filter((shot) => shot.runs === run).length}</p>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
