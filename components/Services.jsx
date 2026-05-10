"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import SectionLabel from "./SectionLabel";

const services = [
  { num: "01", title: "Art Direction", desc: "We guide every visual decision from start to finish, ensuring clarity, emotion, and impact across every touchpoint of your brand." },
  { num: "02", title: "Brand Identity", desc: "From strategy to execution, we shape consistent brand systems that speak clearly and feel uniquely ownable across all mediums." },
  { num: "03", title: "Motion Direction", desc: "We use motion as a design tool, adding clarity, rhythm, and energy to digital experiences with purpose and intention." },
  { num: "04", title: "Web Development", desc: "Design meets execution with real-time, scalable websites, all crafted with modern frameworks for speed, precision, and performance." },
  { num: "05", title: "UI/UX Design", desc: "User-centered interfaces that balance beauty with function. Every interaction designed to feel intuitive and visually sharp." },
  { num: "06", title: "Creative Strategy", desc: "We define the creative backbone of your project, aligning business goals with visual storytelling that connects with audiences." },
];

export default function Services() {
  const [open, setOpen] = useState(null);

  return (
    <section id="services" className="py-20 md:py-32 px-6 md:px-10 border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel left="Capabilities" number="04" right="Digital Execution" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold tracking-tight leading-none">
            Services
          </h2>
          <p className="text-[13px] text-muted tracking-wide">({services.length})</p>
        </motion.div>

        <div className="space-y-0">
          {services.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="border-b border-border"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center gap-6 py-6 md:py-8 text-left group"
              >
                <span className="text-[13px] text-muted font-mono w-8 shrink-0">{s.num}</span>
                <h3 className="font-display text-[clamp(1.1rem,2.5vw,1.8rem)] font-semibold tracking-tight flex-1">
                  {s.title}
                </h3>
                <div className="h-8 w-8 rounded-full border border-border flex items-center justify-center group-hover:bg-white/5 transition-colors shrink-0">
                  {open === i ? <Minus size={14} /> : <Plus size={14} />}
                </div>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pl-14 pb-8 text-[15px] text-accent leading-relaxed max-w-[600px]">
                      {s.desc}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
