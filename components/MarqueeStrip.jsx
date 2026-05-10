"use client";
import { motion } from "framer-motion";

export default function MarqueeStrip() {
  const items = ["Pattern Dimensions", "and Moments that", "Connect and Leave a", "Bold Impact."];
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="py-6 border-y border-border overflow-hidden"
    >
      <div className="marquee-track flex items-center gap-8 whitespace-nowrap">
        {repeated.map((text, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-[clamp(2rem,5vw,4.5rem)] font-bold tracking-tight">{text}</span>
            <span className="text-[24px] text-muted">✦</span>
          </span>
        ))}
      </div>
    </motion.section>
  );
}
