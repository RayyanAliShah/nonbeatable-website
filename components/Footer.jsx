"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const images = [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&h=400&fit=crop",
  "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=450&fit=crop",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300&h=400&fit=crop",
  "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=400&h=300&fit=crop",
];

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-border">
      {/* Image marquee */}
      <div className="overflow-hidden py-10 border-b border-border">
        <div className="marquee-track flex items-center gap-3">
          {[...images, ...images].map((src, i) => (
            <div key={i} className="shrink-0 w-[200px] md:w-[280px] aspect-[4/5] rounded-xl overflow-hidden bg-white/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-cover opacity-70 hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>

      {/* CTA + Info */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            {["Independent", "Multidisciplinary", "Focused"].map((t) => (
              <span key={t} className="text-[11px] text-muted tracking-widest uppercase">{t}</span>
            ))}
          </div>
          <p className="text-[16px] md:text-[18px] text-accent leading-relaxed max-w-[700px]">
            We build expressive, performance-driven websites by blending clean design and
            modern development to help creative teams and brands stand out with intention.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          {/* Links */}
          <div className="flex gap-16">
            <div>
              <p className="text-[11px] text-muted tracking-widest uppercase mb-4">Quick Links</p>
              <div className="flex flex-col gap-2">
                {["Home", "Work", "Services", "Contact"].map((l) => (
                  <a key={l} href={`#${l.toLowerCase()}`} className="text-[14px] text-accent hover:text-light transition-colors">
                    {l}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] text-muted tracking-widest uppercase mb-4">Networks</p>
              <div className="flex flex-col gap-2">
                {["Instagram", "Dribbble", "Behance", "Twitter"].map((l) => (
                  <a key={l} href="#" className="text-[14px] text-accent hover:text-light transition-colors inline-flex items-center gap-1">
                    {l}
                    <ArrowUpRight size={10} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Logo + copyright */}
          <div className="text-right">
            <p className="font-display text-[28px] md:text-[36px] font-bold tracking-tight mb-2">
              Nonbeatable<span className="text-muted">®</span>
            </p>
            <p className="text-[12px] text-muted">&copy; {new Date().getFullYear()} All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
