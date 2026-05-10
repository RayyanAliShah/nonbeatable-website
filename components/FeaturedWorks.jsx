"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionLabel from "./SectionLabel";

const projects = [
  {
    num: "01",
    title: "Sonder Goods",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop",
  },
  {
    num: "02",
    title: "Halo Wear",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=800&h=600&fit=crop",
  },
  {
    num: "03",
    title: "Lucent Lab",
    category: "Creative Direction",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop",
  },
  {
    num: "04",
    title: "Arc & Bloom",
    category: "Identity Design",
    image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=800&h=600&fit=crop",
  },
  {
    num: "05",
    title: "Atelier Nara",
    category: "Portfolio Site",
    image: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=800&h=600&fit=crop",
  },
];

const fade = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
};

export default function FeaturedWorks() {
  return (
    <section id="works" className="py-20 md:py-32 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel left="Featured Projects" number="03" right="Creative Development" />

        <motion.div {...fade} className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold tracking-tight leading-none">
              Featured Works<span className="text-muted">©</span>
            </h2>
          </div>
          <p className="text-[15px] text-muted max-w-[600px] leading-relaxed">
            Every project is a chance to blend design and development, shaping bold interactive ideas into
            sleek digital realities built with intent, speed, and visual clarity.
          </p>
        </motion.div>

        <div className="space-y-2">
          {projects.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
            >
              <ProjectRow project={p} />
            </motion.div>
          ))}
        </div>

        <motion.div {...fade} className="mt-12 flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/15 text-[14px] font-medium tracking-wide hover:bg-white/5 transition-colors"
          >
            SEE ALL WORKS
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectRow({ project }) {
  return (
    <a href="#" className="group flex items-center gap-6 py-6 md:py-8 border-b border-border hover:border-white/20 transition-colors cursor-pointer">
      {/* Number */}
      <span className="text-[13px] text-muted font-mono w-8 shrink-0">({project.num})</span>

      {/* Image (reveals on hover) */}
      <div className="relative w-20 h-14 md:w-28 md:h-20 rounded-lg overflow-hidden bg-white/5 shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
        />
      </div>

      {/* Title */}
      <h3 className="font-display text-[clamp(1.2rem,3vw,2.2rem)] font-semibold tracking-tight flex-1 group-hover:text-gradient transition-all duration-500">
        {project.title}
      </h3>

      {/* Category */}
      <span className="hidden md:block text-[13px] text-muted tracking-wide">{project.category}</span>

      {/* Arrow */}
      <div className="h-10 w-10 rounded-full border border-border flex items-center justify-center group-hover:bg-white group-hover:text-dark transition-all duration-300 shrink-0">
        <ArrowUpRight size={16} strokeWidth={1.5} className="group-hover:rotate-45 transition-transform duration-300" />
      </div>
    </a>
  );
}
