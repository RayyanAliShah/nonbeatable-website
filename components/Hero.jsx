"use client";
import { motion } from "framer-motion";

const textReveal = {
  hidden: { y: 100, opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 1, delay: 0.3 + i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex flex-col justify-end pb-16 md:pb-20 px-6 md:px-10 overflow-hidden">
      {/* Video background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-20"
          src="https://framerusercontent.com/assets/fEkvm0HYUUFHc0WiH6ssCVGITR0.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-dark/30" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto w-full">
        {/* Top meta */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-8 flex items-center gap-4"
        >
          <span className="section-label">Based in Pakistan</span>
          <span className="h-px w-12 bg-white/20" />
        </motion.div>

        {/* Main heading */}
        <div className="overflow-hidden">
          <motion.h1
            custom={0}
            variants={textReveal}
            initial="hidden"
            animate="visible"
            className="font-display text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.9] tracking-tight"
          >
            Art Direction
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            custom={1}
            variants={textReveal}
            initial="hidden"
            animate="visible"
            className="font-display text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.9] tracking-tight"
          >
            + Creative
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            custom={2}
            variants={textReveal}
            initial="hidden"
            animate="visible"
            className="font-display text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.9] tracking-tight italic text-gradient"
          >
            Developer
          </motion.h1>
        </div>

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex items-end justify-between"
        >
          <div className="flex items-center gap-6">
            {["Art Direction", "Branding", "Strategy", "Web Design"].map((s) => (
              <span key={s} className="text-[12px] text-muted tracking-wide hidden md:block">{s}</span>
            ))}
          </div>
          <div className="flex flex-col items-center gap-2">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1.5"
            >
              <div className="w-1 h-2 rounded-full bg-white/50" />
            </motion.div>
            <span className="text-[10px] text-muted tracking-widest uppercase">Scroll</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
