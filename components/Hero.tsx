"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#050505]"
    >
      {/* Epic 4k Background Image with Parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y: yBg }}>
        <Image
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=3872&auto=format&fit=crop"
          alt="Epic Space Background"
          fill
          className="object-cover opacity-40 mix-blend-screen"
          priority
          referrerPolicy="no-referrer"
        />
        {/* Gradient overlay to blend with the rest of the site */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/80 to-[#050505]" />
      </motion.div>

      <div className="absolute inset-0 pointer-events-none ambient-glow z-0"></div>

      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-6xl w-full"
        style={{ y: yText, opacity: opacityText }}
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-block text-[11px] uppercase tracking-[0.3em] text-white/40 border border-white/10 rounded-full py-2 px-5 mb-10 backdrop-blur-sm"
        >
          AI Engine Optimization
        </motion.span>

        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(4rem,15vw,12rem)] font-bold leading-[0.9] tracking-[-0.04em] lowercase text-white drop-shadow-2xl"
          >
            vector rank
          </motion.h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 text-[clamp(1.125rem,2vw,1.5rem)] text-white/50 font-light leading-relaxed max-w-2xl"
        >
          A high paying client was looking for your business — but chose your
          competitor instead. Simply because ChatGPT recommended them and not
          you. We&apos;ll fix that. 100% guaranteed.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-12 flex flex-col sm:flex-row items-center gap-4"
        >
          <button className="group relative inline-flex items-center gap-4 py-3 pr-3 pl-6 bg-white rounded-full transition-all duration-300 hover:bg-white/90 hover:scale-105 active:scale-95">
            <span className="text-xs uppercase tracking-[0.15em] text-black font-bold">
              Get your free audit
            </span>
            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight className="w-4 h-4 text-white" />
            </div>
          </button>
          <button className="inline-flex items-center gap-3 py-3 px-7 border border-white/15 rounded-full transition-all duration-300 text-xs uppercase tracking-[0.15em] text-white/60 bg-transparent hover:border-white/30 hover:text-white/80 hover:bg-white/5">
            See how it works
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/30">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4 text-white/30" />
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-[30vh] bg-gradient-to-t from-[#050505] to-transparent pointer-events-none z-20"></div>
    </section>
  );
}
