import type { FormatKey, RankingRow } from "./types";

const intl: RankingRow[] = [
  { rank: 1, player: "Virat Kohli", team: "India", runs: 15180, matches: 300, average: 51.1, strikeRate: 91.8, hundreds: 43, fifties: 77 },
  { rank: 2, player: "Rohit Sharma", team: "India", runs: 13220, matches: 286, average: 43.2, strikeRate: 95.4, hundreds: 34, fifties: 62 },
  { rank: 3, player: "Babar Azam", team: "Pakistan", runs: 12150, matches: 270, average: 48.6, strikeRate: 88.2, hundreds: 31, fifties: 68 },
  { rank: 4, player: "Joe Root", team: "England", runs: 11920, matches: 245, average: 49.7, strikeRate: 67.5, hundreds: 33, fifties: 59 },
  { rank: 5, player: "KL Rahul", team: "India", runs: 8250, matches: 210, average: 39.8, strikeRate: 92.4, hundreds: 18, fifties: 64 },
  { rank: 6, player: "David Warner", team: "Australia", runs: 8120, matches: 205, average: 40.4, strikeRate: 94.3, hundreds: 20, fifties: 46 },
];

export const sinceDebutRankings: Record<FormatKey, RankingRow[]> = {
  tests: [
    { rank: 1, player: "Joe Root", team: "England", runs: 9620, matches: 118, average: 50.6, strikeRate: 56.4, hundreds: 29, fifties: 43 },
    { rank: 2, player: "Steve Smith", team: "Australia", runs: 7340, matches: 88, average: 57.2, strikeRate: 54.2, hundreds: 23, fifties: 31 },
    { rank: 3, player: "Virat Kohli", team: "India", runs: 6400, matches: 82, average: 45.1, strikeRate: 55.7, hundreds: 20, fifties: 27 },
    { rank: 4, player: "Kane Williamson", team: "New Zealand", runs: 6150, matches: 78, average: 53.4, strikeRate: 52.9, hundreds: 21, fifties: 24 },
    { rank: 12, player: "KL Rahul", team: "India", runs: 3007, matches: 56, average: 34.4, strikeRate: 52.8, hundreds: 8, fifties: 15 },
  ],
  odis: [
    { rank: 1, player: "Virat Kohli", team: "India", runs: 8200, matches: 178, average: 58.6, strikeRate: 96.1, hundreds: 30, fifties: 39 },
    { rank: 2, player: "Rohit Sharma", team: "India", runs: 7600, matches: 170, average: 49.8, strikeRate: 98.0, hundreds: 24, fifties: 32 },
    { rank: 3, player: "Babar Azam", team: "Pakistan", runs: 6900, matches: 145, average: 56.1, strikeRate: 89.5, hundreds: 21, fifties: 34 },
    { rank: 8, player: "KL Rahul", team: "India", runs: 3043, matches: 82, average: 49.1, strikeRate: 88.9, hundreds: 7, fifties: 18 },
    { rank: 9, player: "Jos Buttler", team: "England", runs: 3008, matches: 90, average: 42.0, strikeRate: 118.7, hundreds: 8, fifties: 14 },
  ],
  t20is: [
    { rank: 1, player: "Rohit Sharma", team: "India", runs: 3350, matches: 120, average: 32.2, strikeRate: 142.1, hundreds: 4, fifties: 28 },
    { rank: 2, player: "Virat Kohli", team: "India", runs: 3150, matches: 98, average: 51.6, strikeRate: 138.4, hundreds: 1, fifties: 28 },
    { rank: 3, player: "Babar Azam", team: "Pakistan", runs: 2980, matches: 104, average: 41.9, strikeRate: 130.2, hundreds: 3, fifties: 26 },
    { rank: 5, player: "KL Rahul", team: "India", runs: 2265, matches: 72, average: 37.8, strikeRate: 139.1, hundreds: 2, fifties: 22 },
    { rank: 6, player: "Glenn Maxwell", team: "Australia", runs: 2180, matches: 85, average: 30.2, strikeRate: 154.0, hundreds: 3, fifties: 10 },
  ],
  ipl: [
    { rank: 1, player: "Virat Kohli", team: "RCB", runs: 5690, matches: 162, average: 41.8, strikeRate: 132.7, hundreds: 5, fifties: 42 },
    { rank: 2, player: "Shikhar Dhawan", team: "Multiple", runs: 5200, matches: 155, average: 36.2, strikeRate: 127.8, hundreds: 2, fifties: 39 },
    { rank: 3, player: "KL Rahul", team: "Multiple", runs: 4683, matches: 132, average: 45.5, strikeRate: 134.6, hundreds: 4, fifties: 37 },
    { rank: 4, player: "Rohit Sharma", team: "MI", runs: 4208, matches: 158, average: 31.9, strikeRate: 130.1, hundreds: 1, fifties: 25 },
    { rank: 5, player: "David Warner", team: "Multiple", runs: 3980, matches: 125, average: 40.2, strikeRate: 139.8, hundreds: 2, fifties: 34 },
  ],
  allInternational: intl,
  firstClass: intl,
};
