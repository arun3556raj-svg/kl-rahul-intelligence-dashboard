"use client";

import { Bar, BarChart, CartesianGrid, Legend, Radar, RadarChart, PolarAngleAxis, PolarGrid, PolarRadiusAxis, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { comparisons } from "@/data/comparisons";
import { chartPalette } from "@/lib/utils";
import { ChartCard } from "./ChartCard";
import { PlayerHighlightCard } from "./PlayerHighlightCard";

export function ComparisonSection() {
  const radar = comparisons.map((player) => ({
    player: player.player,
    Runs: Math.round(player.runs / 160),
    Average: player.average,
    Strike: Math.round(player.strikeRate / 3),
    Boundary: player.boundaryPercentage,
  }));

  return (
    <div className="grid gap-5">
      <PlayerHighlightCard />
      <div className="grid gap-5 lg:grid-cols-2">
        <ChartCard title="Runs and scoring rate" kicker="Dedicated comparison">
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
              <BarChart data={comparisons}>
                <CartesianGrid stroke="var(--line)" vertical={false} />
                <XAxis dataKey="player" tick={{ fill: "var(--text-muted)", fontSize: 11 }} interval={0} angle={-18} textAnchor="end" height={70} />
                <YAxis tick={{ fill: "var(--text-muted)" }} />
                <Tooltip contentStyle={{ background: "var(--panel)", border: "1px solid var(--line)", color: "var(--text-strong)" }} />
                <Legend />
                <Bar dataKey="runs" fill={chartPalette.gold} radius={[6, 6, 0, 0]} />
                <Bar dataKey="strikeRate" fill={chartPalette.blue} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Role profile radar" kicker="Shape not ranking">
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
              <RadarChart data={radar}>
                <PolarGrid stroke="var(--line)" />
                <PolarAngleAxis dataKey="player" tick={{ fill: "var(--text-muted)", fontSize: 11 }} />
                <PolarRadiusAxis tick={{ fill: "var(--text-muted)" }} />
                <Radar name="Runs" dataKey="Runs" stroke={chartPalette.gold} fill={chartPalette.gold} fillOpacity={0.16} />
                <Radar name="Average" dataKey="Average" stroke={chartPalette.green} fill={chartPalette.green} fillOpacity={0.12} />
                <Radar name="Boundary" dataKey="Boundary" stroke={chartPalette.rose} fill={chartPalette.rose} fillOpacity={0.12} />
                <Tooltip contentStyle={{ background: "var(--panel)", border: "1px solid var(--line)", color: "var(--text-strong)" }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {comparisons.map((player) => (
          <article key={player.player} className={`rounded-lg border p-4 ${player.player === "KL Rahul" ? "border-amber-300/50 bg-amber-300/12" : "border-[var(--line)] bg-[var(--panel)]"}`}>
            <p className="font-semibold text-[var(--text-strong)]">{player.player}</p>
            <p className="mt-1 text-sm text-[var(--text-muted)]">{player.role} · {player.primaryPosition}</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
              <span>Avg <b className="text-[var(--text-strong)]">{player.average}</b></span>
              <span>SR <b className="text-[var(--text-strong)]">{player.strikeRate}</b></span>
              <span>100s <b className="text-[var(--text-strong)]">{player.hundreds}</b></span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
