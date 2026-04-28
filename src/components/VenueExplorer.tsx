"use client";

import { useMemo, useState } from "react";
import { venues } from "@/data/venues";
import type { FormatKey } from "@/data/types";
import { FilterBar } from "./FilterBar";

const formats: FormatKey[] = ["tests", "odis", "t20is", "ipl"];

export function VenueExplorer() {
  const [format, setFormat] = useState<FormatKey>("ipl");
  const [search, setSearch] = useState("");
  const filtered = useMemo(
    () => venues.filter((venue) => venue.format === format && `${venue.venue} ${venue.city} ${venue.country}`.toLowerCase().includes(search.toLowerCase())),
    [format, search],
  );

  return (
    <div>
      <FilterBar activeFormat={format} onFormatChange={setFormat} formats={formats} search={search} onSearch={setSearch} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {filtered.map((venue) => (
          <article key={venue.venue} className="relative min-h-56 overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--panel)] p-5">
            <div
              className="absolute right-4 top-4 rounded-full bg-amber-300/20"
              style={{ width: venue.impact * 1.15, height: venue.impact * 1.15 }}
            />
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">{venue.city}, {venue.country}</p>
              <h3 className="mt-3 text-xl font-semibold text-[var(--text-strong)]">{venue.venue}</h3>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <Metric label="Runs" value={venue.runs} />
                <Metric label="Matches" value={venue.matches} />
                <Metric label="Average" value={venue.average} />
                <Metric label="Highest" value={venue.highest} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{label}</p>
      <p className="font-semibold text-[var(--text-strong)]">{value}</p>
    </div>
  );
}
