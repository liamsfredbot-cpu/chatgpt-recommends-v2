"use client";

import { motion } from "motion/react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative py-16 px-6 md:px-12 lg:px-24 bg-black border-t border-white/5">
      <div className="max-w-[80rem] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4 lowercase">
              vector rank
            </h3>
            <p className="text-sm text-white/40 leading-relaxed max-w-sm">
              Make AI recommend your business instead of your competitors.
              Guaranteed results or full refund.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-white/30 mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {["About", "Case Studies", "Pricing", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-sm text-white/50 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-white/30 mb-5">
              Resources
            </h4>
            <ul className="space-y-3">
              {["Blog", "AI Audit Tool", "Documentation", "Support"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-xs text-white/30">
          © {new Date().getFullYear()} Vector Rank. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
