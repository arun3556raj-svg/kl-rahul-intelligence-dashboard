"use client";

import { motion } from "framer-motion";

export function SectionHeader({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
  description?: string; // kept for compat, intentionally unused
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45 }}
      className="mb-8"
    >
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2
        className="font-display text-4xl md:text-6xl tracking-wide"
        style={{ color: "var(--text-strong)" }}
      >
        {title}
      </h2>
    </motion.div>
  );
}
