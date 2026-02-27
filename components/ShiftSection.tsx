"use client";

import { motion } from "motion/react";
import { CheckCircle2, XCircle } from "lucide-react";

export function ShiftSection() {
  return (
    <section className="relative py-32 px-6 md:py-40 md:px-12 lg:px-24 bg-[#050505] overflow-hidden">
      <div className="max-w-[80rem] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-20 md:mb-28"
        >
          <span className="block text-[11px] uppercase tracking-[0.3em] text-white/30 mb-6">
            Two Paths
          </span>
          <h2 className="text-[clamp(2.25rem,6vw,4.5rem)] leading-none tracking-[-0.03em] font-light italic text-white/50 lowercase">
            you can keep grinding.
          </h2>
          <h2 className="text-[clamp(2.25rem,6vw,4.5rem)] leading-none tracking-[-0.03em] font-bold text-white lowercase mt-2">
            or let AI do the selling.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* What Most Do */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-panel p-8 md:p-10 rounded-2xl opacity-60 hover:opacity-100 transition-opacity duration-500"
          >
            <div className="flex items-center gap-4 mb-8 relative z-10">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                <XCircle className="w-6 h-6 text-white/30" />
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-white/30">
                  What Most Do
                </span>
                <span className="text-2xl font-bold text-white/50">
                  The Grind
                </span>
              </div>
            </div>
            <ul className="space-y-4 relative z-10">
              {[
                "Post content every day that takes hours and barely gets seen",
                "Spend money on ads that stop working the second you turn them off",
                "Chase leads who aren't ready to buy and need convincing",
                "Never stops — miss a week and the leads dry up",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-white/30"
                >
                  <div className="w-1 h-1 rounded-full bg-white/20 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Vector Rank */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative p-8 md:p-10 rounded-2xl border border-blue-500/20 bg-blue-500/5 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="flex items-center gap-4 mb-8 relative z-10">
              <div className="w-12 h-12 rounded-full bg-blue-500/15 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-cyan-400/70">
                  With Us
                </span>
                <span className="text-2xl font-bold text-white">
                  Vector Rank
                </span>
              </div>
            </div>
            <ul className="space-y-4 relative z-10">
              {[
                "Zero effort from you — we handle everything",
                "New leads come to you on autopilot, every single day",
                "These people are ready to buy right now — no convincing needed",
                "Works while you sleep, take days off, or go on holiday",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-white/70"
                >
                  <div className="w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.6)] mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
