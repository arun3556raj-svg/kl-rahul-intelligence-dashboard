import type { WagonShot } from "./types";

const formats = ["tests", "odis", "t20is", "ipl"] as const;
const opponents = ["Australia", "England", "West Indies", "Pakistan", "Mumbai Indians"];

export const wagonWheelMock: WagonShot[] = Array.from({ length: 90 }, (_, index) => {
  const runValues = [1, 2, 4, 6] as const;
  return {
    id: `shot-${index}`,
    format: formats[index % formats.length],
    opposition: opponents[index % opponents.length],
    angle: (index * 37 + (index % 5) * 9) % 360,
    distance: 22 + ((index * 13) % 74),
    runs: runValues[index % runValues.length],
  };
});
