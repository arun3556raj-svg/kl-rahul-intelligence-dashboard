"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
  }, [light]);

  return (
    <button
      onClick={() => setLight((v) => !v)}
      aria-label="Toggle theme"
      style={{
        position: "fixed",
        top: 24,
        right: 24,
        zIndex: 50,
        background: "var(--card-bg)",
        border: "1px solid var(--card-border)",
        borderRadius: 6,
        padding: "6px 14px",
        color: "var(--muted)",
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        cursor: "pointer",
        transition: "color 0.15s, border-color 0.15s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.color = "var(--gold)";
        (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--gold-edge)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.color = "var(--muted)";
        (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--card-border)";
      }}
    >
      {light ? "Dark" : "Light"}
    </button>
  );
}
