export type FormatKey =
  | "tests"
  | "odis"
  | "t20is"
  | "ipl"
  | "firstClass"
  | "allInternational";

export type FormatLabel =
  | "Tests"
  | "ODIs"
  | "T20Is"
  | "IPL"
  | "First-class"
  | "All International";

export type StatMetric = {
  label: string;
  value: number | string;
  suffix?: string;
  prefix?: string;
  tone?: "gold" | "blue" | "green" | "rose" | "neutral";
};

export type FormatStat = {
  key: FormatKey;
  label: FormatLabel;
  runs: number;
  matches: number;
  innings: number;
  average: number;
  strikeRate: number;
  hundreds: number;
  fifties: number;
  highest: string;
  boundaries: number;
  sixes: number;
};

export type YearPoint = {
  year: number;
  runs: number;
  average: number;
  strikeRate: number;
  hundreds?: number;
  fifties?: number;
};

export type CategoryStat = {
  name: string;
  runs: number;
  average: number;
  strikeRate?: number;
  matches?: number;
  highest?: string;
};

export type RankingRow = {
  rank: number;
  player: string;
  team: string;
  runs: number;
  matches: number;
  average: number;
  strikeRate: number;
  hundreds: number;
  fifties: number;
};

export type RaceFrame = {
  year: number;
  values: Array<{
    player: string;
    team: string;
    runs: number;
  }>;
};

export type FormatDeepDive = {
  key: FormatKey;
  label: FormatLabel;
  summary: string;
  byYear: YearPoint[];
  byOpponent: CategoryStat[];
  byVenue: CategoryStat[];
  battingPositions: CategoryStat[];
  splits: CategoryStat[];
  bestInnings: Array<{
    score: string;
    opponent: string;
    venue: string;
    year: number;
    note: string;
  }>;
};

export type VenueStat = {
  venue: string;
  city: string;
  country: string;
  format: FormatKey;
  runs: number;
  matches: number;
  average: number;
  highest: string;
  impact: number;
};

export type OpponentStat = {
  opponent: string;
  format: FormatKey;
  runs: number;
  average: number;
  strikeRate: number;
  best: string;
};

export type Partnership = {
  partner: string;
  runs: number;
  opponent: string;
  venue: string;
  match: string;
  format: FormatKey;
  contribution?: number;
};

export type TimelineEvent = {
  year: number;
  title: string;
  category: string;
  description: string;
};

export type WagonShot = {
  id: string;
  format: FormatKey;
  opposition: string;
  angle: number;
  distance: number;
  runs: 1 | 2 | 3 | 4 | 6;
};

export type NewsItem = {
  title: string;
  type: "News" | "Fixture" | "Squad" | "Schedule";
  date: string;
  source: string;
  summary: string;
};

export type ComparisonPlayer = {
  player: string;
  role: string;
  primaryPosition: string;
  runs: number;
  average: number;
  strikeRate: number;
  hundreds: number;
  fifties: number;
  boundaryPercentage: number;
};
