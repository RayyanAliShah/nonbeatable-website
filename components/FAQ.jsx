"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import SectionLabel from "./SectionLabel";

const faqs = [
  { q: "What services do you offer?", a: "We offer end-to-end creative services including art direction, brand identity, UI/UX design, web development, motion direction, and creative strategy. Every project is tailored to the specific needs and goals of the client." },
  { q: "What is your typical turnaround time?", a: "Timeline depends on the scope. A single-page site can be delivered in 5 to 7 days. Multi-page projects with CMS and animations typically take 2 to 4 weeks. We always agree on deadlines upfront." },
  { q: "Do you work with specific frameworks?", a: "We primarily build with Next.js, React, and Tailwind CSS for production sites. For rapid prototyping and simpler projects, we also work with Framer and Webflow. The choice depends on what best serves the project." },
  { q: "Can you handle both design and build?", a: "Yes. We operate as a full-stack creative studio. From initial concept and visual direction through to final code and deployment. No handoffs, no gaps between design and development." },
  { q: "Do you offer brand strategy too?", a: "Absolutely. Brand strategy is often where we start. We define positioning, visual language, tone, and identity systems before moving into design and build. Strategy ensures every visual decision has purpose." },
  { q: "What does your process look like?", a: "Discovery and strategy first. Then visual direction and wireframes. Followed by high-fidelity design, animation direction, and development. We review at every stage and iterate until it feels right." },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-20 md:py-32 px-6 md:px-10 border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel left="Help Center" number="11" right="Clarifications" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold tracking-tight leading-none mb-6"
            >
              FAQ.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[15px] text-muted leading-relaxed max-w-[400px]"
            >
              Clarifying deliverables before they begin with real process and honest answers.
            </motion.p>
          </div>

          <div className="space-y-0">
            {faqs.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="border-b border-border"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center gap-4 py-5 md:py-6 text-left group"
                >
                  <span className="text-[13px] text-muted font-mono shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[15px] md:text-[16px] font-medium tracking-tight flex-1">
                    {f.q}
                  </h3>
                  <div className="h-7 w-7 rounded-full border border-border flex items-center justify-center shrink-0 group-hover:bg-white/5 transition-colors">
                    {open === i ? <Minus size={12} /> : <Plus size={12} />}
                  </div>
                </button>

                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pl-10 pb-6 text-[14px] text-accent leading-relaxed max-w-[500px]">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
