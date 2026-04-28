"use client";

import { motion } from "framer-motion";
import { achievements } from "@/data/achievements";

export function Timeline() {
  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="absolute left-5 top-0 h-full w-px bg-[var(--line)] md:left-1/2" />
      {achievements.map((event, index) => (
        <motion.article
          key={`${event.year}-${event.title}`}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className={`relative mb-8 pl-14 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:pl-0" : "md:ml-auto md:pl-12"}`}
        >
          <div className={`absolute top-5 grid h-10 w-10 place-items-center rounded-full border border-amber-300/50 bg-[var(--bg)] text-sm font-semibold text-[var(--accent)] ${index % 2 === 0 ? "left-0 md:-right-5 md:left-auto" : "left-0 md:-left-5"}`}>
            {event.year.toString().slice(2)}
          </div>
          <div className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">{event.category}</p>
            <h3 className="mt-2 text-xl font-semibold text-[var(--text-strong)]">{event.title}</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{event.description}</p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
