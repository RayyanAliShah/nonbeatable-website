"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionLabel from "./SectionLabel";

const plans = [
  {
    price: "$99",
    name: "Starter Plan",
    desc: "Perfect for small launches and personal sites that need a fast online presence.",
    features: ["One-page website", "Custom layout & visuals", "Mobile-first responsive build", "Fast delivery (within 7 days)", "Design system setup", "SEO-ready structure", "Basic CMS integration", "Contact form setup"],
  },
  {
    price: "$299",
    name: "Growth Plan",
    desc: "Designed for growing brands that need flexibility and CMS support.",
    features: ["Up to 5 pages", "CMS-powered sections", "Component-based structure", "Motion design & transitions", "Clean UX-focused layout", "Device-optimized responsiveness", "Style guide system", "Email capture / integrations"],
    featured: true,
  },
  {
    price: "$899",
    name: "Full Scope Plan",
    desc: "Best for studios or teams needing structure and enterprise-level execution.",
    features: ["10+ pages with CMS", "Advanced layout strategy", "Full brand system support", "Animation direction", "Custom-built components", "CMS training", "Launch support + QA", "Performance optimization"],
  },
];

export default function Pricing() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-10 border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel left="Project Pricing" number="09" right="Custom Quotes" />

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold tracking-tight leading-none mb-16"
        >
          Pick Plans.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`rounded-2xl border p-8 md:p-10 flex flex-col card-lift ${
                p.featured
                  ? "border-white/20 bg-white/[0.04] pricing-glow"
                  : "border-border bg-white/[0.02]"
              }`}
            >
              <div className="mb-8">
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="font-display text-[48px] md:text-[56px] font-bold tracking-tight">{p.price}</span>
                  <span className="text-[14px] text-muted">/Month</span>
                </div>
                <h3 className="text-[18px] font-semibold tracking-tight mb-2">{p.name}</h3>
                <p className="text-[13px] text-muted leading-relaxed">{p.desc}</p>
              </div>

              <div className="space-y-3 flex-1">
                {p.features.map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <Check size={14} strokeWidth={2} className="text-accent mt-0.5 shrink-0" />
                    <span className="text-[13px] text-accent">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
