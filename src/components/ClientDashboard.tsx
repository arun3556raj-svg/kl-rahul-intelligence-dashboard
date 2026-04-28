"use client";

import { motion } from "framer-motion";
import { ArrowDown, CalendarClock, Newspaper, Shield, Sparkles } from "lucide-react";
import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChartRace } from "@/components/BarChartRace";
import { CareerSummary } from "@/components/CareerSummary";
import { ChartCard } from "@/components/ChartCard";
import { ComparisonSection } from "@/components/ComparisonSection";
import { ExpandableSection } from "@/components/ExpandableSection";
import { FilterBar } from "@/components/FilterBar";
import { LeaderboardTable } from "@/components/LeaderboardTable";
import { OpponentExplorer } from "@/components/OpponentExplorer";
import { PartnershipGraph } from "@/components/PartnershipGraph";
import { SectionHeader } from "@/components/SectionHeader";
import { StatCard } from "@/components/StatCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Timeline } from "@/components/Timeline";
import { VenueExplorer } from "@/components/VenueExplorer";
import { WagonWheel } from "@/components/WagonWheel";
import { formatDeepDives, formatStats } from "@/data/formatStats";
import { heroMetrics } from "@/data/klRahulCareer";
import { iplBoundarySplit, iplFranchiseRuns, iplOpponentHeatmap, iplPhaseRuns, iplSeasonRuns, iplVenueCards } from "@/data/iplStats";
import { newsMock } from "@/data/newsMock";
import { sinceDebutRankings } from "@/data/sinceDebutRankings";
import type { FormatKey } from "@/data/types";
import { chartPalette, formatNumber } from "@/lib/utils";

const leaderboardFormats: FormatKey[] = ["tests", "odis", "t20is", "ipl", "allInternational"];
const chartTooltip = {
  background: "var(--panel)",
  border: "1px solid var(--line)",
  color: "var(--text-strong)",
  borderRadius: 12,
};

export function ClientDashboard() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <ThemeToggle />
      <HeroSection />
      <PageSection id="overview">
        <SectionHeader
          eyebrow="Career Overview"
          title="A dashboard built around roles, formats, and momentum."
          description="The first screen keeps tables secondary and gives the career shape through stat cards, radial summaries, and format-level context."
        />
        <CareerSummary />
      </PageSection>
      <SinceDebutSection />
      <PageSection id="race">
        <SectionHeader
          eyebrow="Interactive Race"
          title="Run Race: watch the career volume move."
          description="A mock year-by-year race model highlights KL Rahul while keeping the component ready for yearly API snapshots."
        />
        <BarChartRace />
      </PageSection>
      <FormatDeepDiveSections />
      <IPLChapter />
      <PageSection id="wagon">
        <SectionHeader
          eyebrow="Shot Geography"
          title="Wagon-wheel style shot maps without real image dependency."
          description="A reusable radial component models shot angle, distance, run value, opposition, and format for future ball-by-ball data."
        />
        <WagonWheel />
      </PageSection>
      <BoundariesSection />
      <PageSection id="venues">
        <SectionHeader
          eyebrow="Venue Explorer"
          title="Map-inspired venue clusters for where the runs feel heaviest."
          description="Searchable cards use impact bubbles and compact metrics rather than dense first-view tables."
        />
        <VenueExplorer />
      </PageSection>
      <PageSection id="opponents">
        <SectionHeader
          eyebrow="Opponent Explorer"
          title="Matchups sorted by runs, average, or scoring tempo."
          description="Format filters keep the opponent story focused and make future data updates straightforward."
        />
        <OpponentExplorer />
      </PageSection>
      <PageSection id="partnerships">
        <SectionHeader
          eyebrow="Partnerships"
          title="Connections, stands, and shared pressure."
          description="The network-style panel turns partnerships into a relationship layer, then supports it with high-signal cards."
        />
        <PartnershipGraph />
      </PageSection>
      <PageSection id="comparison">
        <SectionHeader
          eyebrow="Player Comparison"
          title="One dedicated comparison chapter, clean and controlled."
          description="KL Rahul stays visually highlighted while the charts compare role shape, runs, strike rate, and boundary tendency."
        />
        <ComparisonSection />
      </PageSection>
      <PageSection id="timeline">
        <SectionHeader
          eyebrow="Milestones"
          title="A timeline for the innings that changed the reading."
          description="Debuts, comeback knocks, tournament performances, IPL peaks, and captaincy moments are arranged as a scroll-reveal story."
        />
        <Timeline />
      </PageSection>
      <NewsSection />
    </main>
  );
}

function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 md:px-10">
      <div className="pitch-grid absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(247,201,72,0.22),transparent_30%),radial-gradient(circle_at_20%_70%,rgba(109,211,255,0.18),transparent_35%)]" />
      <div className="absolute left-1/2 top-1/2 h-[72vmin] w-[72vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-200/10" />
      <div className="ball-trail absolute right-[8%] top-[18%] h-52 w-52 rounded-full" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm text-amber-100">
            <Sparkles size={16} />
            KL Rahul Intelligence Dashboard
          </div>
          <h1 className="max-w-4xl text-balance text-6xl font-semibold leading-[0.94] text-[var(--text-strong)] md:text-8xl">
            KL Rahul
          </h1>
          <p className="mt-5 text-2xl font-medium text-[var(--accent)] md:text-4xl">Elegance. Timing. Numbers.</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--text-muted)]">
            A cinematic cricket intelligence product built with mock data today and a real-data architecture for tomorrow.
          </p>
          <a
            href="#overview"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-6 py-4 font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:scale-105"
          >
            Explore Career
            <ArrowDown size={18} />
          </a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative"
        >
          <div className="scoreboard-panel relative overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--glass-strong)] p-5 backdrop-blur-xl">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--text-muted)]">Live career matrix</p>
              <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(113,230,162,0.9)]" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {heroMetrics.map((metric) => (
                <StatCard key={metric.label} metric={metric} compact />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PageSection({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative px-5 py-20 md:px-10 md:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--line)] to-transparent" />
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

function SinceDebutSection() {
  const [format, setFormat] = useState<FormatKey>("allInternational");
  const rows = sinceDebutRankings[format];

  return (
    <PageSection id="since-debut">
      <SectionHeader
        eyebrow="Since KL Rahul's Debut"
        title="A premium leaderboard, not a plain table."
        description="Tabs, filters, and visual highlighting make Rahul easy to find while preserving the comparison context around him."
      />
      <FilterBar activeFormat={format} onFormatChange={setFormat} formats={leaderboardFormats} />
      <LeaderboardTable rows={rows} />
    </PageSection>
  );
}

function FormatDeepDiveSections() {
  return (
    <PageSection id="deep-dives">
      <SectionHeader
        eyebrow="Format Deep Dives"
        title="Expandable chapters keep the story rich without crowding the page."
        description="Each format leads with charts: year trends, opponents, venues, batting position, splits, and best innings cards."
      />
      <div className="grid gap-4">
        {formatDeepDives.map((deepDive, index) => (
          <ExpandableSection key={deepDive.key} title={deepDive.label} summary={deepDive.summary} defaultOpen={index === 0}>
            <div className="grid gap-5">
              <div className="grid gap-5 lg:grid-cols-2">
                <ChartCard title="Runs, average, and scoring tempo" kicker={deepDive.label}>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                      <ComposedChart data={deepDive.byYear}>
                        <CartesianGrid stroke="var(--line)" vertical={false} />
                        <XAxis dataKey="year" tick={{ fill: "var(--text-muted)" }} />
                        <YAxis tick={{ fill: "var(--text-muted)" }} />
                        <Tooltip contentStyle={chartTooltip} />
                        <Legend />
                        <Bar dataKey="runs" fill={chartPalette.gold} radius={[6, 6, 0, 0]} />
                        <Line dataKey="average" stroke={chartPalette.green} strokeWidth={2.5} dot={false} />
                        <Line dataKey="strikeRate" stroke={chartPalette.blue} strokeWidth={2.5} dot={false} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </ChartCard>
                <ChartCard title="Opponent run profile" kicker="Matchups">
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                      <BarChart data={deepDive.byOpponent} layout="vertical" margin={{ left: 20 }}>
                        <CartesianGrid stroke="var(--line)" horizontal={false} />
                        <XAxis type="number" tick={{ fill: "var(--text-muted)" }} />
                        <YAxis type="category" dataKey="name" tick={{ fill: "var(--text-muted)" }} width={95} />
                        <Tooltip contentStyle={chartTooltip} />
                        <Bar dataKey="runs" fill={chartPalette.blue} radius={[0, 8, 8, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </ChartCard>
              </div>
              <div className="grid gap-5 lg:grid-cols-3">
                <ChartCard title="Venue runs" kicker="Places">
                  <MiniBars data={deepDive.byVenue} />
                </ChartCard>
                <ChartCard title="Batting position" kicker="Role">
                  <MiniBars data={deepDive.battingPositions} />
                </ChartCard>
                <ChartCard title="Home / away / neutral" kicker="Split">
                  <MiniBars data={deepDive.splits} />
                </ChartCard>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {deepDive.bestInnings.map((innings) => (
                  <article key={`${innings.score}-${innings.year}`} className="rounded-lg border border-[var(--line)] bg-[var(--glass)] p-4">
                    <p className="text-4xl font-semibold text-[var(--accent)]">{innings.score}</p>
                    <h4 className="mt-3 font-semibold text-[var(--text-strong)]">vs {innings.opponent}</h4>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">{innings.venue}, {innings.year}</p>
                    <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{innings.note}</p>
                  </article>
                ))}
              </div>
            </div>
          </ExpandableSection>
        ))}
      </div>
    </PageSection>
  );
}

function MiniBars({ data }: { data: Array<{ name?: string; phase?: string; runs: number; average?: number }> }) {
  const max = Math.max(...data.map((item) => item.runs));
  return (
    <div className="space-y-4">
      {data.map((item) => (
        <div key={item.name ?? item.phase}>
          <div className="mb-1 flex justify-between gap-3 text-sm">
            <span className="text-[var(--text-strong)]">{item.name ?? item.phase}</span>
            <span className="text-[var(--text-muted)]">{formatNumber(item.runs)}</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-[var(--track)]">
            <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${Math.max(6, (item.runs / max) * 100)}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function IPLChapter() {
  return (
    <PageSection id="ipl">
      <SectionHeader
        eyebrow="IPL Special"
        title="A franchise-era chapter with rhythm, roles, and phases."
        description="Season trends, franchise runs, phase analysis, boundaries, opponent heat, and venue cards are kept visual-first."
      />
      <div className="grid gap-5">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            { label: "IPL runs", value: 4683, tone: "gold" as const },
            { label: "Season peak", value: 670, tone: "rose" as const },
            { label: "IPL average", value: 45.5, tone: "green" as const },
            { label: "IPL strike rate", value: 134.6, tone: "blue" as const },
          ].map((metric) => (
            <StatCard key={metric.label} metric={metric} compact />
          ))}
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <ChartCard title="Season-wise runs" kicker="IPL">
            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                <AreaChart data={iplSeasonRuns}>
                  <defs>
                    <linearGradient id="iplArea" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor={chartPalette.gold} stopOpacity={0.5} />
                      <stop offset="100%" stopColor={chartPalette.gold} stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="var(--line)" vertical={false} />
                  <XAxis dataKey="season" tick={{ fill: "var(--text-muted)" }} />
                  <YAxis tick={{ fill: "var(--text-muted)" }} />
                  <Tooltip contentStyle={chartTooltip} />
                  <Area dataKey="runs" stroke={chartPalette.gold} strokeWidth={3} fill="url(#iplArea)" />
                  <Line dataKey="strikeRate" stroke={chartPalette.rose} strokeWidth={2} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
          <ChartCard title="Franchise-wise runs" kicker="Team phases">
            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                <BarChart data={iplFranchiseRuns}>
                  <CartesianGrid stroke="var(--line)" vertical={false} />
                  <XAxis dataKey="franchise" tick={{ fill: "var(--text-muted)", fontSize: 11 }} interval={0} angle={-14} textAnchor="end" height={65} />
                  <YAxis tick={{ fill: "var(--text-muted)" }} />
                  <Tooltip contentStyle={chartTooltip} />
                  <Bar dataKey="runs" fill={chartPalette.blue} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          <ChartCard title="Overs phase analysis" kicker="Opener vs finish">
            <MiniBars data={iplPhaseRuns} />
          </ChartCard>
          <ChartCard title="Boundary split" kicker="Shot value">
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                <PieChart>
                  <Pie data={iplBoundarySplit} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92}>
                    {iplBoundarySplit.map((item, index) => (
                      <Cell key={item.name} fill={[chartPalette.gold, chartPalette.rose, chartPalette.blue][index]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={chartTooltip} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
          <ChartCard title="Opponent heat" kicker="Mock heatmap">
            <div className="grid grid-cols-2 gap-3">
              {iplOpponentHeatmap.map((cell) => (
                <div key={`${cell.opponent}-${cell.venue}`} className="rounded-md border border-[var(--line)] p-3" style={{ background: `rgba(247, 201, 72, ${Math.min(0.35, cell.runs / 900)})` }}>
                  <p className="font-semibold text-[var(--text-strong)]">{cell.opponent}</p>
                  <p className="text-xs text-[var(--text-muted)]">{cell.venue}</p>
                  <p className="mt-2 text-xl font-semibold text-[var(--accent)]">{cell.runs}</p>
                </div>
              ))}
            </div>
          </ChartCard>
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          {iplVenueCards.map((venue) => (
            <article key={venue.venue} className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">{venue.city}</p>
              <h3 className="mt-2 text-lg font-semibold text-[var(--text-strong)]">{venue.venue}</h3>
              <p className="mt-4 text-3xl font-semibold text-[var(--accent)]">{venue.runs}</p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{venue.tag}</p>
            </article>
          ))}
        </div>
      </div>
    </PageSection>
  );
}

function BoundariesSection() {
  const boundaryData = formatStats.slice(0, 4).map((format) => ({
    format: format.label,
    fours: format.boundaries,
    sixes: format.sixes,
    boundaryPct: Math.round(((format.boundaries * 4 + format.sixes * 6) / format.runs) * 100),
  }));
  const bestKnocks = [
    { score: "132*", format: "IPL", boundaries: "14 fours, 7 sixes", share: "78%" },
    { score: "110*", format: "T20I", boundaries: "12 fours, 5 sixes", share: "71%" },
    { score: "149", format: "Test", boundaries: "20 fours, 1 six", share: "56%" },
  ];

  return (
    <PageSection id="boundaries">
      <SectionHeader
        eyebrow="Boundaries"
        title="Where touch becomes visible scoreboard pressure."
        description="Boundary volume, six-hitting, year trends, run share, and boundary-heavy innings are arranged as visual cards."
      />
      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <ChartCard title="Format-wise boundaries" kicker="Fours and sixes">
          <div className="h-80">
              <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
              <BarChart data={boundaryData}>
                <CartesianGrid stroke="var(--line)" vertical={false} />
                <XAxis dataKey="format" tick={{ fill: "var(--text-muted)" }} />
                <YAxis tick={{ fill: "var(--text-muted)" }} />
                <Tooltip contentStyle={chartTooltip} />
                <Legend />
                <Bar dataKey="fours" stackId="a" fill={chartPalette.gold} radius={[6, 6, 0, 0]} />
                <Bar dataKey="sixes" stackId="a" fill={chartPalette.rose} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Boundary run percentage" kicker="Run source">
          <div className="space-y-5">
            {boundaryData.map((item) => (
              <div key={item.format}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-[var(--text-strong)]">{item.format}</span>
                  <span className="text-[var(--accent)]">{item.boundaryPct}%</span>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-[var(--track)]">
                  <div className="h-full rounded-full bg-gradient-to-r from-amber-300 to-rose-300" style={{ width: `${item.boundaryPct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {bestKnocks.map((knock) => (
          <article key={knock.score} className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-5">
            <p className="text-4xl font-semibold text-[var(--accent)]">{knock.score}</p>
            <p className="mt-2 font-semibold text-[var(--text-strong)]">{knock.format}</p>
            <p className="mt-3 text-sm text-[var(--text-muted)]">{knock.boundaries}</p>
            <p className="mt-1 text-sm text-[var(--text-muted)]">Boundary share {knock.share}</p>
          </article>
        ))}
      </div>
    </PageSection>
  );
}

function NewsSection() {
  const icons = {
    News: Newspaper,
    Fixture: CalendarClock,
    Squad: Shield,
    Schedule: CalendarClock,
  };

  return (
    <PageSection id="news">
      <SectionHeader
        eyebrow="News & Future Matches"
        title="API-ready cards for the live layer."
        description="These cards are mock-fed now, but the shapes are ready for news feeds, fixtures, squad updates, and tournament schedules."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {newsMock.map((item) => {
          const Icon = icons[item.type];
          return (
            <article key={item.title} className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-5">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                <Icon size={18} />
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">{item.type} · {item.date}</p>
              <h3 className="mt-3 text-lg font-semibold text-[var(--text-strong)]">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{item.summary}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">{item.source}</p>
            </article>
          );
        })}
      </div>
    </PageSection>
  );
}
