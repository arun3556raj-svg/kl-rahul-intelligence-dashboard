"use client";

import { motion } from "framer-motion";
import { ArrowDown, CalendarClock, Newspaper, Shield } from "lucide-react";
import { useState } from "react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell,
  ComposedChart, Legend, Line, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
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
import {
  iplBoundarySplit, iplFranchiseRuns, iplOpponentHeatmap,
  iplPhaseRuns, iplSeasonRuns, iplVenueCards,
} from "@/data/iplStats";
import { newsMock } from "@/data/newsMock";
import { sinceDebutRankings } from "@/data/sinceDebutRankings";
import type { FormatKey } from "@/data/types";
import { chartPalette, formatNumber } from "@/lib/utils";

const leaderboardFormats: FormatKey[] = ["tests", "odis", "t20is", "ipl", "allInternational"];

const chartTooltip = {
  background: "var(--bg2)",
  border: "1px solid var(--card-border)",
  color: "var(--text-strong)",
  borderRadius: 8,
};

/* ══════════════════════════════════════
   MAIN EXPORT
══════════════════════════════════════ */
export function ClientDashboard() {
  return (
    <main style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--white)", overflowX: "hidden" }}>
      <ThemeToggle />
      <HeroSection />
      <PageSection id="overview">
        <SectionHeader eyebrow="Career Overview" title="Numbers. Formats. Momentum." />
        <CareerSummary />
      </PageSection>
      <SinceDebutSection />
      <PageSection id="race">
        <SectionHeader eyebrow="Run Race" title="Career Volume, Year by Year." />
        <BarChartRace />
      </PageSection>
      <FormatDeepDiveSections />
      <IPLChapter />
      <PageSection id="wagon">
        <SectionHeader eyebrow="Shot Geography" title="Wagon Wheel." />
        <WagonWheel />
      </PageSection>
      <BoundariesSection />
      <PageSection id="venues">
        <SectionHeader eyebrow="Venue Explorer" title="Where the Runs Land." />
        <VenueExplorer />
      </PageSection>
      <PageSection id="opponents">
        <SectionHeader eyebrow="Opponent Explorer" title="Matchups. Averages. Tempo." />
        <OpponentExplorer />
      </PageSection>
      <PageSection id="partnerships">
        <SectionHeader eyebrow="Partnerships" title="Stands. Connections. Pressure." />
        <PartnershipGraph />
      </PageSection>
      <PageSection id="comparison">
        <SectionHeader eyebrow="Player Comparison" title="Side by Side." />
        <ComparisonSection />
      </PageSection>
      <PageSection id="timeline">
        <SectionHeader eyebrow="Milestones" title="Innings That Changed Everything." />
        <Timeline />
      </PageSection>
      <NewsSection />
      <PageFooter />
    </main>
  );
}

/* ══════════════════════════════════════
   CINEMATIC HERO
══════════════════════════════════════ */
function HeroSection() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        background: "#060607",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Nav bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "28px 48px 0",
          position: "relative",
          zIndex: 10,
        }}
      >
        <span
          className="font-condensed"
          style={{ fontSize: 12, letterSpacing: "0.26em", textTransform: "uppercase", color: "var(--gold)", fontWeight: 700 }}
        >
          Cricket Intelligence
        </span>
        <span style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", display: "flex", alignItems: "center", gap: 8 }}>
          <span className="nav-dot" />
          Live · Apr 2026
        </span>
      </div>

      {/* Atmospheric background layers */}
      <div
        style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: `
            radial-gradient(ellipse 80% 60% at 68% 50%, rgba(200,150,42,0.09) 0%, transparent 65%),
            radial-gradient(ellipse 40% 80% at 15% 100%, rgba(200,150,42,0.04) 0%, transparent 60%),
            linear-gradient(180deg, #060607 0%, #0a0a0b 60%, #060607 100%)
          `,
        }}
      />

      {/* Pitch lines SVG */}
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.055, pointerEvents: "none" }}
        viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="720" cy="450" rx="660" ry="360" fill="none" stroke="rgba(200,150,42,1)" strokeWidth="0.8" />
        <ellipse cx="720" cy="450" rx="300" ry="200" fill="none" stroke="rgba(200,150,42,1)" strokeWidth="0.6" strokeDasharray="6 6" />
        <rect x="700" y="200" width="40" height="500" fill="none" stroke="rgba(200,150,42,1)" strokeWidth="0.6" />
        <line x1="688" y1="290" x2="752" y2="290" stroke="rgba(200,150,42,1)" strokeWidth="0.5" />
        <line x1="688" y1="610" x2="752" y2="610" stroke="rgba(200,150,42,1)" strokeWidth="0.5" />
        <circle cx="720" cy="450" r="3" fill="rgba(200,150,42,0.5)" />
      </svg>

      {/* Ghost jersey number */}
      <div className="ghost-number">1</div>

      {/* Gold scan line at bottom of hero area */}
      <div
        style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: 1,
          background: "linear-gradient(90deg, transparent 0%, rgba(200,150,42,0.4) 30%, rgba(200,150,42,0.4) 70%, transparent 100%)",
        }}
      />

      {/* Hero content */}
      <div
        style={{
          flex: 1, display: "flex", alignItems: "flex-end",
          padding: "0 48px 56px", position: "relative", zIndex: 2,
          justifyContent: "space-between", flexWrap: "wrap", gap: 32,
        }}
      >
        {/* Left — Player identity */}
        <div>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="eyebrow" style={{ marginBottom: 12 }}
          >
            India · Right-Hand Bat · Wicketkeeper
          </motion.p>

          <h1 className="font-display" style={{ fontSize: "clamp(72px, 11vw, 160px)", lineHeight: 0.88, letterSpacing: "0.01em" }}>
            <motion.span
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.15 }}
              style={{
                display: "inline-block",
                background: "linear-gradient(160deg, #f0ede8 25%, rgba(240,237,232,0.45) 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}
            >
              KL{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.38, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: "inline-block", color: "var(--gold)", WebkitTextFillColor: "var(--gold)" }}
            >
              RAHUL
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.55 }}
            className="font-condensed"
            style={{ marginTop: 14, fontSize: 13, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)" }}
          >
            Kannur Lokesh Rahul &nbsp;·&nbsp; Born 18 Apr 1992
          </motion.p>

          {/* Debut timeline */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.7 }}
            style={{ display: "flex", gap: 28, marginTop: 24, flexWrap: "wrap" }}
          >
            {[
              { label: "Test Debut", val: "Aug 2014" },
              { label: "ODI Debut", val: "Jun 2016" },
              { label: "T20I Debut", val: "Jul 2016" },
              { label: "IPL Debut", val: "2013" },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-condensed" style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--muted)" }}>{item.label}</p>
                <p className="font-condensed" style={{ fontSize: 16, fontWeight: 600, color: "var(--white)", marginTop: 2 }}>{item.val}</p>
              </div>
            ))}
          </motion.div>

          <motion.a
            href="#overview"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}
            style={{
              display: "inline-flex", alignItems: "center", gap: 10, marginTop: 32,
              background: "var(--gold)", color: "#080809",
              padding: "12px 28px", borderRadius: 4,
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700, fontSize: 13, letterSpacing: "0.2em",
              textTransform: "uppercase", textDecoration: "none",
            }}
          >
            Explore Career <ArrowDown size={16} />
          </motion.a>
        </div>

        {/* Right — Hero anchor stats */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ display: "flex", gap: 40, alignItems: "flex-end", flexWrap: "wrap" }}
        >
          {[
            { label: "Career Runs", val: "7,607", sub: "All Formats" },
            { label: "Intl. Centuries", val: "14", sub: "Tests + ODIs + T20Is" },
            { label: "Highest Score", val: "199", sub: "vs South Africa" },
          ].map((stat, i) => (
            <div key={stat.label} style={{ textAlign: "right" }}>
              {i > 0 && (
                <div style={{
                  position: "absolute", left: -20, top: "50%", transform: "translateY(-50%)",
                  width: 1, height: 40, background: "var(--gold-edge)",
                }} />
              )}
              <p className="font-condensed" style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--muted)" }}>{stat.label}</p>
              <p className="font-display" style={{ fontSize: 48, lineHeight: 1, color: "var(--gold)", marginTop: 4 }}>{stat.val}</p>
              <p className="font-condensed" style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>{stat.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Stat cards panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        style={{
          position: "relative", zIndex: 2,
          background: "var(--bg2)",
          borderTop: "1px solid var(--card-border)",
          padding: "24px 48px",
        }}
      >
        <div className="scoreboard-panel" style={{ position: "relative", overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
            {heroMetrics.map((metric) => (
              <StatCard key={metric.label} metric={metric} compact />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ══════════════════════════════════════
   PAGE SECTION WRAPPER
══════════════════════════════════════ */
function PageSection({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} style={{ position: "relative", padding: "80px 48px" }}>
      <div className="section-line" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>{children}</div>
    </section>
  );
}

/* ══════════════════════════════════════
   SINCE DEBUT
══════════════════════════════════════ */
function SinceDebutSection() {
  const [format, setFormat] = useState<FormatKey>("allInternational");
  const rows = sinceDebutRankings[format];
  return (
    <PageSection id="since-debut">
      <SectionHeader eyebrow="Since KL Rahul's Debut" title="The Leaderboard." />
      <FilterBar activeFormat={format} onFormatChange={setFormat} formats={leaderboardFormats} />
      <LeaderboardTable rows={rows} />
    </PageSection>
  );
}

/* ══════════════════════════════════════
   FORMAT DEEP DIVES
══════════════════════════════════════ */
function FormatDeepDiveSections() {
  return (
    <PageSection id="deep-dives">
      <SectionHeader eyebrow="Format Deep Dives" title="Test. ODI. T20I. IPL." />
      <div style={{ display: "grid", gap: 16 }}>
        {formatDeepDives.map((deepDive, index) => (
          <ExpandableSection key={deepDive.key} title={deepDive.label} summary={deepDive.summary} defaultOpen={index === 0}>
            <div style={{ display: "grid", gap: 20 }}>
              <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))" }}>
                <ChartCard title="Runs · Average · Strike Rate" kicker={deepDive.label}>
                  <div style={{ height: 320 }}>
                    <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                      <ComposedChart data={deepDive.byYear}>
                        <CartesianGrid stroke="var(--line)" vertical={false} />
                        <XAxis dataKey="year" tick={{ fill: "var(--muted)", fontFamily: "Barlow Condensed", fontSize: 11 }} />
                        <YAxis tick={{ fill: "var(--muted)", fontFamily: "Barlow Condensed", fontSize: 11 }} />
                        <Tooltip contentStyle={chartTooltip} />
                        <Legend />
                        <Bar dataKey="runs" fill={chartPalette.gold} radius={[4, 4, 0, 0]} />
                        <Line dataKey="average" stroke={chartPalette.green} strokeWidth={2.5} dot={false} />
                        <Line dataKey="strikeRate" stroke={chartPalette.blue} strokeWidth={2.5} dot={false} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </ChartCard>
                <ChartCard title="Opponent Run Profile" kicker="Matchups">
                  <div style={{ height: 320 }}>
                    <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                      <BarChart data={deepDive.byOpponent} layout="vertical" margin={{ left: 20 }}>
                        <CartesianGrid stroke="var(--line)" horizontal={false} />
                        <XAxis type="number" tick={{ fill: "var(--muted)", fontFamily: "Barlow Condensed", fontSize: 11 }} />
                        <YAxis type="category" dataKey="name" tick={{ fill: "var(--muted)", fontFamily: "Barlow Condensed", fontSize: 11 }} width={95} />
                        <Tooltip contentStyle={chartTooltip} />
                        <Bar dataKey="runs" fill={chartPalette.blue} radius={[0, 6, 6, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </ChartCard>
              </div>
              <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
                <ChartCard title="Venue Runs" kicker="Places"><MiniBars data={deepDive.byVenue} /></ChartCard>
                <ChartCard title="Batting Position" kicker="Role"><MiniBars data={deepDive.battingPositions} /></ChartCard>
                <ChartCard title="Home · Away · Neutral" kicker="Split"><MiniBars data={deepDive.splits} /></ChartCard>
              </div>
              <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
                {deepDive.bestInnings.map((innings) => (
                  <article key={`${innings.score}-${innings.year}`} className="kl-card" style={{ padding: 20 }}>
                    <p className="font-display" style={{ fontSize: 40, color: "var(--gold)" }}>{innings.score}</p>
                    <h4 className="font-condensed" style={{ marginTop: 12, fontWeight: 600, fontSize: 14, letterSpacing: "0.08em", color: "var(--text-strong)" }}>
                      vs {innings.opponent}
                    </h4>
                    <p style={{ marginTop: 4, fontSize: 12, color: "var(--muted)" }}>{innings.venue}, {innings.year}</p>
                    <p style={{ marginTop: 10, fontSize: 12, lineHeight: 1.6, color: "var(--muted)" }}>{innings.note}</p>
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

/* Mini bar helper */
function MiniBars({ data }: { data: Array<{ name?: string; phase?: string; runs: number; average?: number }> }) {
  const max = Math.max(...data.map((item) => item.runs));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {data.map((item) => (
        <div key={item.name ?? item.phase}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span className="font-condensed" style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-strong)" }}>
              {item.name ?? item.phase}
            </span>
            <span className="font-condensed" style={{ fontSize: 12, color: "var(--gold)" }}>{formatNumber(item.runs)}</span>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${Math.max(4, (item.runs / max) * 100)}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════
   IPL CHAPTER
══════════════════════════════════════ */
function IPLChapter() {
  return (
    <PageSection id="ipl">
      <SectionHeader eyebrow="IPL Special" title="Franchise Cricket. Runs. Rhythm." />
      <div style={{ display: "grid", gap: 20 }}>
        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
          {[
            { label: "IPL Runs", value: 4683, tone: "gold" as const },
            { label: "Season Peak", value: 670, tone: "rose" as const },
            { label: "IPL Average", value: 45.5, tone: "green" as const },
            { label: "IPL Strike Rate", value: 134.6, tone: "blue" as const },
          ].map((metric) => (
            <StatCard key={metric.label} metric={metric} compact />
          ))}
        </div>

        <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))" }}>
          <ChartCard title="Season-wise Runs" kicker="IPL">
            <div style={{ height: 320 }}>
              <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                <AreaChart data={iplSeasonRuns}>
                  <defs>
                    <linearGradient id="iplArea" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor={chartPalette.gold} stopOpacity={0.45} />
                      <stop offset="100%" stopColor={chartPalette.gold} stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="var(--line)" vertical={false} />
                  <XAxis dataKey="season" tick={{ fill: "var(--muted)", fontFamily: "Barlow Condensed", fontSize: 11 }} />
                  <YAxis tick={{ fill: "var(--muted)", fontFamily: "Barlow Condensed", fontSize: 11 }} />
                  <Tooltip contentStyle={chartTooltip} />
                  <Area dataKey="runs" stroke={chartPalette.gold} strokeWidth={2.5} fill="url(#iplArea)" />
                  <Line dataKey="strikeRate" stroke={chartPalette.rose} strokeWidth={2} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
          <ChartCard title="Franchise-wise Runs" kicker="Teams">
            <div style={{ height: 320 }}>
              <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                <BarChart data={iplFranchiseRuns}>
                  <CartesianGrid stroke="var(--line)" vertical={false} />
                  <XAxis dataKey="franchise" tick={{ fill: "var(--muted)", fontSize: 11, fontFamily: "Barlow Condensed" }} interval={0} angle={-14} textAnchor="end" height={65} />
                  <YAxis tick={{ fill: "var(--muted)", fontFamily: "Barlow Condensed", fontSize: 11 }} />
                  <Tooltip contentStyle={chartTooltip} />
                  <Bar dataKey="runs" fill={chartPalette.blue} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

        <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
          <ChartCard title="Phase Analysis" kicker="Overs"><MiniBars data={iplPhaseRuns} /></ChartCard>
          <ChartCard title="Boundary Split" kicker="Shot Value">
            <div style={{ height: 220 }}>
              <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                <PieChart>
                  <Pie data={iplBoundarySplit} dataKey="value" nameKey="name" innerRadius={52} outerRadius={88}>
                    {iplBoundarySplit.map((item, index) => (
                      <Cell key={item.name} fill={[chartPalette.gold, chartPalette.rose, chartPalette.blue][index]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={chartTooltip} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
          <ChartCard title="Opponent Heat" kicker="Heatmap">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {iplOpponentHeatmap.map((cell) => (
                <div
                  key={`${cell.opponent}-${cell.venue}`}
                  className="kl-card"
                  style={{ padding: 12, background: `rgba(200,150,42,${Math.min(0.3, cell.runs / 900)})` }}
                >
                  <p className="font-condensed" style={{ fontWeight: 600, fontSize: 13, color: "var(--text-strong)" }}>{cell.opponent}</p>
                  <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{cell.venue}</p>
                  <p className="font-display" style={{ marginTop: 8, fontSize: 24, color: "var(--gold)" }}>{cell.runs}</p>
                </div>
              ))}
            </div>
          </ChartCard>
        </div>

        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
          {iplVenueCards.map((venue) => (
            <article key={venue.venue} className="kl-card" style={{ padding: 20 }}>
              <p className="font-condensed" style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--muted)" }}>{venue.city}</p>
              <h3 className="font-condensed" style={{ marginTop: 6, fontSize: 16, fontWeight: 600, color: "var(--text-strong)" }}>{venue.venue}</h3>
              <p className="font-display" style={{ marginTop: 16, fontSize: 36, color: "var(--gold)" }}>{venue.runs}</p>
              <p style={{ marginTop: 4, fontSize: 12, color: "var(--muted)" }}>{venue.tag}</p>
            </article>
          ))}
        </div>
      </div>
    </PageSection>
  );
}

/* ══════════════════════════════════════
   BOUNDARIES
══════════════════════════════════════ */
function BoundariesSection() {
  const boundaryData = formatStats.slice(0, 4).map((format) => ({
    format: format.label,
    fours: format.boundaries,
    sixes: format.sixes,
    boundaryPct: Math.round(((format.boundaries * 4 + format.sixes * 6) / format.runs) * 100),
  }));
  const bestKnocks = [
    { score: "132*", format: "IPL", boundaries: "14 fours · 7 sixes", share: "78%" },
    { score: "110*", format: "T20I", boundaries: "12 fours · 5 sixes", share: "71%" },
    { score: "149", format: "Test", boundaries: "20 fours · 1 six", share: "56%" },
  ];

  return (
    <PageSection id="boundaries">
      <SectionHeader eyebrow="Boundaries" title="Fours. Sixes. Run Share." />
      <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))" }}>
        <ChartCard title="Format-wise Boundaries" kicker="Fours and Sixes">
          <div style={{ height: 320 }}>
            <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
              <BarChart data={boundaryData}>
                <CartesianGrid stroke="var(--line)" vertical={false} />
                <XAxis dataKey="format" tick={{ fill: "var(--muted)", fontFamily: "Barlow Condensed", fontSize: 11 }} />
                <YAxis tick={{ fill: "var(--muted)", fontFamily: "Barlow Condensed", fontSize: 11 }} />
                <Tooltip contentStyle={chartTooltip} />
                <Legend />
                <Bar dataKey="fours" stackId="a" fill={chartPalette.gold} radius={[4, 4, 0, 0]} />
                <Bar dataKey="sixes" stackId="a" fill={chartPalette.rose} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Boundary Run %" kicker="Run Source">
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {boundaryData.map((item) => (
              <div key={item.format}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span className="font-condensed" style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-strong)" }}>{item.format}</span>
                  <span className="font-condensed" style={{ fontSize: 12, color: "var(--gold)", fontWeight: 700 }}>{item.boundaryPct}%</span>
                </div>
                <div className="bar-track" style={{ height: 6 }}>
                  <div style={{ height: "100%", width: `${item.boundaryPct}%`, background: `linear-gradient(90deg, var(--gold), ${chartPalette.rose})`, borderRadius: 3 }} />
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
      <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", marginTop: 20 }}>
        {bestKnocks.map((knock) => (
          <article key={knock.score} className="kl-card" style={{ padding: 20 }}>
            <p className="font-display" style={{ fontSize: 40, color: "var(--gold)" }}>{knock.score}</p>
            <p className="font-condensed" style={{ marginTop: 8, fontWeight: 600, fontSize: 14, letterSpacing: "0.1em", color: "var(--text-strong)" }}>{knock.format}</p>
            <p style={{ marginTop: 10, fontSize: 12, color: "var(--muted)" }}>{knock.boundaries}</p>
            <p style={{ marginTop: 2, fontSize: 12, color: "var(--muted)" }}>Boundary share {knock.share}</p>
          </article>
        ))}
      </div>
    </PageSection>
  );
}

/* ══════════════════════════════════════
   NEWS
══════════════════════════════════════ */
function NewsSection() {
  const icons = { News: Newspaper, Fixture: CalendarClock, Squad: Shield, Schedule: CalendarClock };
  return (
    <PageSection id="news">
      <SectionHeader eyebrow="News & Fixtures" title="Live Layer." />
      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        {newsMock.map((item) => {
          const Icon = icons[item.type as keyof typeof icons];
          return (
            <article key={item.title} className="kl-card" style={{ padding: 20 }}>
              <div style={{
                width: 40, height: 40, borderRadius: "50%",
                background: "var(--gold-soft)", color: "var(--gold)",
                display: "grid", placeItems: "center", marginBottom: 16,
              }}>
                <Icon size={16} />
              </div>
              <p className="font-condensed" style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--muted)" }}>
                {item.type} · {item.date}
              </p>
              <h3 className="font-condensed" style={{ marginTop: 8, fontSize: 16, fontWeight: 600, color: "var(--text-strong)" }}>{item.title}</h3>
              <p style={{ marginTop: 8, fontSize: 12, lineHeight: 1.65, color: "var(--muted)" }}>{item.summary}</p>
              <p className="font-condensed" style={{ marginTop: 12, fontSize: 10, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)" }}>
                {item.source}
              </p>
            </article>
          );
        })}
      </div>
    </PageSection>
  );
}

/* ══════════════════════════════════════
   FOOTER
══════════════════════════════════════ */
function PageFooter() {
  return (
    <footer style={{
      borderTop: "1px solid var(--subtle)",
      padding: "24px 48px 32px",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      flexWrap: "wrap", gap: 12,
    }}>
      <span className="font-condensed" style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)" }}>
        KL Rahul · Career Statistics
      </span>
      <span className="font-condensed" style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gold-dim)" }}>
        Built by Arun
      </span>
      <span className="font-condensed" style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)" }}>
        Data as of Apr 2026
      </span>
    </footer>
  );
}
