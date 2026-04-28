"use client";

import { Cell, Pie, PieChart, PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatStats } from "@/data/formatStats";
import { overviewMetrics } from "@/data/klRahulCareer";
import { chartPalette } from "@/lib/utils";
import { ChartCard } from "./ChartCard";
import { StatCard } from "./StatCard";

const colors = [chartPalette.gold, chartPalette.blue, chartPalette.green, chartPalette.rose, "#b7f7ff"];

export function CareerSummary() {
  const radialData = formatStats.slice(0, 4).map((format) => ({
    name: format.label,
    value: Math.round(format.average),
    fill: colors[formatStats.indexOf(format)],
  }));

  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {overviewMetrics.map((metric) => (
          <StatCard key={metric.label} metric={metric} compact />
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <ChartCard title="Format Run Share" kicker="Career overview">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
              <PieChart>
                <Pie data={formatStats.slice(0, 4)} dataKey="runs" nameKey="label" innerRadius={78} outerRadius={118} paddingAngle={3}>
                  {formatStats.slice(0, 4).map((entry, index) => (
                    <Cell key={entry.key} fill={colors[index]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--panel)", border: "1px solid var(--line)", color: "var(--text-strong)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {formatStats.slice(0, 4).map((item, index) => (
              <div key={item.key} className="rounded-md border border-[var(--line)] bg-[var(--glass)] p-3">
                <div className="mb-2 h-1 w-10 rounded-full" style={{ background: colors[index] }} />
                <p className="text-sm text-[var(--text-muted)]">{item.label}</p>
                <p className="text-lg font-semibold text-[var(--text-strong)]">{item.runs.toLocaleString("en-IN")}</p>
              </div>
            ))}
          </div>
        </ChartCard>
        <ChartCard title="Average Pressure Rings" kicker="Consistency">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
              <RadialBarChart innerRadius="22%" outerRadius="92%" data={radialData} startAngle={90} endAngle={-270}>
                <PolarAngleAxis type="number" domain={[0, 60]} tick={false} />
                <RadialBar dataKey="value" background cornerRadius={18} />
                <Tooltip contentStyle={{ background: "var(--panel)", border: "1px solid var(--line)", color: "var(--text-strong)" }} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {formatStats.slice(0, 4).map((format) => (
              <div key={format.key} className="rounded-md border border-[var(--line)] bg-[var(--glass)] p-3">
                <p className="text-sm text-[var(--text-muted)]">{format.label}</p>
                <p className="text-lg font-semibold text-[var(--text-strong)]">Avg {format.average}</p>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
