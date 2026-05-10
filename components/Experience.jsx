"use client";
import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";

const experience = [
  { company: "Clavmen Studio", period: "2022 - present", role: "Art Director & Designer", location: "Remote" },
  { company: "Modular Eight", period: "2020 - 2022", role: "Senior Developer", location: "Islamabad" },
  { company: "Haus of Signal", period: "2018 - 2020", role: "Creative Technologist", location: "Lahore" },
  { company: "Studio Orbit", period: "2016 - 2018", role: "UI/UX Designer", location: "Karachi" },
  { company: "Novaform Labs", period: "2014 - 2016", role: "Junior Designer", location: "Remote" },
];

export default function Experience() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-10 border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel left="Experience" number="06" right="Digital Craft" />

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold tracking-tight leading-none mb-16"
        >
          Experience.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {/* Left: labels */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="hidden md:flex flex-col gap-3 mb-6"
          >
            <div className="flex gap-6">
              {["Global", "Creative Collabs", "Studio", "Creative Partnerships"].map((t) => (
                <span key={t} className="text-[12px] text-muted tracking-wide">{t}</span>
              ))}
            </div>
          </motion.div>
          <div />

          {/* Timeline rows */}
          <div className="md:col-span-2 space-y-0">
            {experience.map((e, i) => (
              <motion.div
                key={e.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="flex items-center gap-4 md:gap-8 py-5 md:py-6 border-b border-border group hover:bg-white/[0.02] transition-colors px-2 -mx-2 rounded-lg"
              >
                <span className="font-display text-[16px] md:text-[20px] font-semibold tracking-tight flex-1 min-w-0">
                  {e.company}
                </span>
                <span className="text-[12px] text-muted font-mono whitespace-nowrap hidden sm:block">
                  {e.period}
                </span>
                <span className="text-[13px] text-accent whitespace-nowrap hidden md:block flex-1 text-center">
                  {e.role}
                </span>
                <span className="text-[12px] text-muted tracking-wide whitespace-nowrap">
                  {e.location}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
