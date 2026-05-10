"use client";
import { motion } from "framer-motion";

export default function SectionLabel({ left, number, right }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="flex items-center justify-between mb-16 md:mb-20"
    >
      <p className="section-label">© {left}</p>
      <p className="section-label">(NBT® — {number})</p>
      <p className="section-label">{right}</p>
    </motion.div>
  );
}
