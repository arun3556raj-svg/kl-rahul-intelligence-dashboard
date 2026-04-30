"use client";

export function ChartCard({
  title,
  kicker,
  children,
}: {
  title: string;
  kicker?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="kl-card p-5">
      <div className="mb-5">
        {kicker && (
          <p
            className="font-condensed text-xs font-semibold tracking-[0.22em] uppercase mb-1"
            style={{ color: "var(--gold-dim)" }}
          >
            {kicker}
          </p>
        )}
        <h3
          className="font-condensed text-lg font-semibold tracking-wide uppercase"
          style={{ color: "var(--text-strong)" }}
        >
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}
