import type { StatMetric } from "./types";

export const careerSummary = {
  player: "KL Rahul",
  tagline: "Elegance. Timing. Numbers.",
  debutYear: 2014,
  totalInternationalRuns: 8250,
  testRuns: 3007,
  odiRuns: 3043,
  t20iRuns: 2265,
  iplRuns: 4683,
  firstClassRuns: 7450,
  listARuns: 5600,
  domesticT20Runs: 7050,
  hundreds: 18,
  fifties: 64,
  matches: 285,
  innings: 315,
  average: 39.8,
  strikeRate: 92.4,
  boundaries: 1068,
  sixes: 268,
  highestScores: {
    tests: "199",
    odis: "112",
    t20is: "110*",
    ipl: "132*",
    firstClass: "337",
  },
};

export const heroMetrics: StatMetric[] = [
  { label: "International runs", value: careerSummary.totalInternationalRuns, tone: "gold" },
  { label: "Test runs", value: careerSummary.testRuns, tone: "blue" },
  { label: "ODI runs", value: careerSummary.odiRuns, tone: "green" },
  { label: "T20I runs", value: careerSummary.t20iRuns, tone: "rose" },
  { label: "IPL runs", value: careerSummary.iplRuns, tone: "gold" },
  { label: "Hundreds", value: careerSummary.hundreds, tone: "neutral" },
  { label: "Fifties", value: careerSummary.fifties, tone: "neutral" },
];

export const overviewMetrics: StatMetric[] = [
  { label: "International runs", value: careerSummary.totalInternationalRuns, tone: "gold" },
  { label: "IPL runs", value: careerSummary.iplRuns, tone: "rose" },
  { label: "First-class runs", value: careerSummary.firstClassRuns, tone: "blue" },
  { label: "List A runs", value: careerSummary.listARuns, tone: "green" },
  { label: "Domestic T20 runs", value: careerSummary.domesticT20Runs, tone: "rose" },
  { label: "Hundreds", value: careerSummary.hundreds, tone: "gold" },
  { label: "Fifties", value: careerSummary.fifties, tone: "blue" },
  { label: "Matches", value: careerSummary.matches, tone: "neutral" },
  { label: "Innings", value: careerSummary.innings, tone: "neutral" },
  { label: "Average", value: careerSummary.average, tone: "green" },
  { label: "Strike rate", value: careerSummary.strikeRate, tone: "rose" },
  { label: "Boundaries", value: careerSummary.boundaries, tone: "gold" },
];
