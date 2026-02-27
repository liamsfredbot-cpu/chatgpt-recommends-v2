"use client";

import { motion } from "motion/react";

const services = [
  {
    number: "01",
    title: "AI Visibility Audit",
    description:
      "We map how ChatGPT, Perplexity, and other AI models currently see your brand — where you appear, where you don't, and what competitors are being recommended instead.",
  },
  {
    number: "02",
    title: "Entity Architecture",
    description:
      "We restructure your digital presence so AI models recognize you as the definitive authority. Knowledge graphs, structured data, citation networks — built for machines.",
  },
  {
    number: "03",
    title: "Citation Engineering",
    description:
      "We place high-authority content across sources that LLMs trust most — building citation density that forces models to surface your brand in responses.",
  },
  {
    number: "04",
    title: "Continuous Monitoring",
    description:
      "AI models retrain constantly. Our system tracks your position across platforms in real-time with automated alerts when visibility shifts.",
  },
  {
    number: "05",
    title: "Competitive Displacement",
    description:
      "We analyze who's being recommended instead of you and systematically displace them — making you the default answer to high-intent queries.",
  },
  {
    number: "06",
    title: "Performance Guarantee",
    description:
      "100% money-back guarantee. If we don't increase your AI-referred traffic within 90 days, you get a full refund. No questions asked.",
  },
];

export function ServicesSection() {
  return (
    <section className="relative py-32 px-6 md:py-40 md:px-12 lg:px-24 bg-[#050505]">
      <div className="absolute inset-0 pointer-events-none ambient-glow-top z-0"></div>

      <div className="max-w-[80rem] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 md:mb-28"
        >
          <h2 className="text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.1] tracking-[-0.03em] font-bold text-white lowercase mb-6">
            how we make it happen
          </h2>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-white/50 max-w-2xl mx-auto leading-relaxed">
            We engineer your presence across every AI platform where your
            customers are searching
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-panel p-10 rounded-2xl transition-all duration-400 hover:border-white/15 hover:bg-white/5 group"
            >
              <div className="text-xs text-blue-500/70 tracking-[0.2em] mb-6 group-hover:text-blue-400 transition-colors">
                {service.number}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 lowercase group-hover:text-cyan-300 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none ambient-glow-bottom z-0"></div>
    </section>
  );
}
