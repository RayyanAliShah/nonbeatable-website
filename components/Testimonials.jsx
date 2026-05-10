"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionLabel from "./SectionLabel";

const testimonials = [
  {
    quote: "Nonbeatable elevated every layer of our brand's online presence. From motion details to structural layout, every piece felt crafted and intentional. The site performed beautifully and the collaboration was smooth.",
    name: "Lisa Kuroda",
    title: "Founder, Studio Analog",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face",
  },
  {
    quote: "They approach every project with a deep sense of purpose. The work is never just about the surface. It's about how each element functions, connects, and flows. They bring logic, sharpness, and confidence to every decision.",
    name: "Daniel Reyes",
    title: "Director, Framehaus",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
  },
  {
    quote: "Their ability to merge storytelling with clean interaction design is unmatched. They understand not just how things should look, but why they should look that way, and that insight came through in every part of the work.",
    name: "Mei Tanaka",
    title: "UX Designer, Nuro",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
  },
  {
    quote: "Working with Nonbeatable was more than just hiring a design team. It felt like bringing on a creative partner who truly understood our goals. They took our raw ideas, added clarity, and transformed them into something stunning.",
    name: "Julian Pierce",
    title: "Director, Vektor Inc.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-10 border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel left="Testimonials" number="07" right="Real Feedback" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between mb-16"
        >
          <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-bold tracking-tight leading-none">
            Testimonial<span className="text-muted">©</span> Reviews
          </h2>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-3 px-6 py-3 rounded-full border border-border text-[13px] font-medium hover:bg-white/5 transition-colors"
          >
            Get in touch
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-white/[0.02] p-8 md:p-10 card-lift"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} fill="currentColor" className="text-white/30" />
                ))}
              </div>

              <p className="text-[15px] md:text-[16px] text-accent leading-relaxed mb-8">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full overflow-hidden bg-white/10 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.image} alt={t.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <p className="text-[14px] font-semibold tracking-tight">{t.name}</p>
                  <p className="text-[12px] text-muted">{t.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
