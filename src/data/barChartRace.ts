import type { FormatKey, RaceFrame } from "./types";

const players = ["KL Rahul", "Virat Kohli", "Rohit Sharma", "Babar Azam", "Joe Root", "David Warner"];

function makeFrames(multiplier: number): RaceFrame[] {
  return Array.from({ length: 11 }, (_, index) => {
    const year = 2015 + index;
    return {
      year,
      values: players.map((player, playerIndex) => {
        const base = player === "KL Rahul" ? 220 : 360 - playerIndex * 22;
        const surge = player === "KL Rahul" && year >= 2018 ? 155 : 92 + playerIndex * 8;
        return {
          player,
          team: player === "Babar Azam" ? "PAK" : player === "Joe Root" ? "ENG" : player === "David Warner" ? "AUS" : "IND",
          runs: Math.round((base + index * surge + Math.max(0, index - 5) * 120) * multiplier),
        };
      }),
    };
  });
}

export const barChartRace: Record<FormatKey, RaceFrame[]> = {
  tests: makeFrames(0.58),
  odis: makeFrames(0.75),
  t20is: makeFrames(0.38),
  ipl: makeFrames(0.82),
  allInternational: makeFrames(1),
  firstClass: makeFrames(1.1),
};
