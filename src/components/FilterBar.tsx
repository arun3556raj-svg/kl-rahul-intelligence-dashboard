"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import type { FormatKey } from "@/data/types";
import { FormatTabs } from "./FormatTabs";

export function FilterBar({
  activeFormat,
  onFormatChange,
  formats,
  search,
  onSearch,
}: {
  activeFormat: FormatKey;
  onFormatChange: (format: FormatKey) => void;
  formats: FormatKey[];
  search?: string;
  onSearch?: (value: string) => void;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 rounded-lg border border-[var(--line)] bg-[var(--panel)] p-3 md:flex-row md:items-center md:justify-between">
      <FormatTabs formats={formats} active={activeFormat} onChange={onFormatChange} />
      <div className="flex flex-col gap-3 sm:flex-row">
        {onSearch ? (
          <label className="flex h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--glass)] px-4 text-sm text-[var(--text-muted)]">
            <Search size={16} />
            <input
              value={search}
              onChange={(event) => onSearch(event.target.value)}
              className="w-44 bg-transparent text-[var(--text-strong)] outline-none placeholder:text-[var(--text-muted)]"
              placeholder="Search"
            />
          </label>
        ) : null}
        <div className="flex h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--glass)] px-4 text-sm text-[var(--text-muted)]">
          <SlidersHorizontal size={16} />
          <span>2014-2026</span>
          <span className="h-1 w-1 rounded-full bg-[var(--text-muted)]" />
          <span>Min 12 innings</span>
        </div>
      </div>
    </div>
  );
}
