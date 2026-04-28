"use client";

import dynamic from "next/dynamic";

const ClientDashboard = dynamic(
  () => import("@/components/ClientDashboard").then((module) => module.ClientDashboard),
  {
    ssr: false,
    loading: () => (
      <main className="grid min-h-screen place-items-center bg-[var(--bg)] text-[var(--text-strong)]">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--accent)]">KL Rahul Intelligence Dashboard</p>
          <h1 className="mt-4 text-3xl font-semibold">Loading career matrix</h1>
        </div>
      </main>
    ),
  },
);

export default function Home() {
  return <ClientDashboard />;
}
