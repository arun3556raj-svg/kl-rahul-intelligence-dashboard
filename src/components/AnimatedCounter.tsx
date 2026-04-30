"use client";

import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { formatNumber } from "@/lib/utils";

type AnimatedCounterProps = {
  value: number | string;
  prefix?: string;
  suffix?: string;
  className?: string;
  style?: CSSProperties;
};

export function AnimatedCounter({ value, prefix = "", suffix = "", className, style }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const numericValue = typeof value === "number" ? value : Number.NaN;
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => formatNumber(Math.round(latest)));

  useEffect(() => {
    if (!inView || Number.isNaN(numericValue)) return;
    const controls = animate(count, numericValue, { duration: 1.4, ease: [0.2, 0.8, 0.2, 1] });
    return controls.stop;
  }, [count, inView, numericValue]);

  if (Number.isNaN(numericValue)) {
    return (
      <span ref={ref} className={className} style={style}>
        {prefix}
        {value}
        {suffix}
      </span>
    );
  }

  return (
    <span ref={ref} className={className} style={style}>
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}
