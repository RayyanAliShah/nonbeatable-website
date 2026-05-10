"use client";
import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 px-6 md:px-10 border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel left="Personal Profile" number="05" right="Visual Thinker" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {/* Images */}
          <motion.div {...fade(0)} className="grid grid-cols-2 gap-3">
            <div className="space-y-3">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=530&fit=crop"
                  alt="Portrait"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-white/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop"
                  alt="Creative"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-3 pt-8">
              <div className="aspect-square rounded-2xl overflow-hidden bg-white/5">
                <video
                  autoPlay loop muted playsInline
                  className="h-full w-full object-cover"
                  src="https://framerusercontent.com/assets/fEkvm0HYUUFHc0WiH6ssCVGITR0.mp4"
                />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=530&fit=crop"
                  alt="Studio"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <div className="flex flex-col justify-center">
            <motion.p {...fade(0.1)} className="text-[14px] text-muted leading-relaxed mb-6">
              Blending design and code with functional clarity and creative precision.
              Delivering thoughtful digital systems with structure, flow, and expressive interaction.
            </motion.p>

            <motion.p {...fade(0.2)} className="text-[16px] md:text-[18px] text-accent leading-relaxed mb-10">
              We bridge creative direction with real-world execution, combining design and
              development into one seamless workflow to deliver digital experiences that are
              thoughtful, fast, and built to perform.
            </motion.p>

            <motion.div {...fade(0.3)}>
              <a
                href="#works"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-light text-dark text-[14px] font-semibold tracking-wide hover:opacity-90 transition-opacity"
              >
                SEE WORKS
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
