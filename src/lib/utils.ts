import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatNumber(value: number | string) {
  if (typeof value === "string") return value;
  return new Intl.NumberFormat("en-IN").format(value);
}

export const chartPalette = {
  gold: "#f7c948",
  blue: "#6dd3ff",
  green: "#71e6a2",
  rose: "#ff7a90",
  ink: "#101827",
  muted: "#8fa3b8",
};
