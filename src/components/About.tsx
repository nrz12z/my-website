"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Cpu, Compass, Lightbulb } from "lucide-react";

const PILLARS = [
  {
    icon: Compass,
    title: "Creative Digital Experiences",
    description:
      "Designing and engineering interactive websites and web applications with clear visual craft and smooth motion.",
    accent: "text-sky-300",
  },
  {
    icon: Cpu,
    title: "AI-Powered Tools & Tech",
    description:
      "Exploring emerging AI capabilities, voice interaction, and intelligent workflows to shape useful next-gen tools.",
    accent: "text-amber-300",
  },
  {
    icon: Code2,
    title: "Modern Web Development",
    description:
      "Working with modern frameworks, clean TypeScript architecture, and responsive interactive design across devices.",
    accent: "text-zinc-200",
  },
  {
    icon: Lightbulb,
    title: "Ideas to Practical Products",
    description:
      "Turning early concepts into focused, usable digital products built around clarity and real-world purpose.",
    accent: "text-sky-200",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#121212] pt-28 pb-20 sm:pt-36 sm:pb-24 px-6 sm:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top,rgba(125,211,252,0.06),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-sky-300 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
              <span>01 // About Me</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] text-white leading-[1.06]">
              Neerz Thapa.
              <span className="block mt-1 text-zinc-400 font-normal text-2xl sm:text-3xl">
                Creative Developer &amp; Independent Digital Creator.
              </span>
            </h2>

            <p className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed">
              Under <span className="text-white font-medium">NEERZ</span>, I
              build creative digital experiences and modern web applications
              that balance visual atmosphere with practical engineering.
            </p>

            <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
              My work sits at the intersection of interactive web design, modern
              frontend development, and exploring AI-powered technologies—taking
              ideas from rough concept to thoughtful, usable digital products.
            </p>

            <div className="mt-8 inline-flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-zinc-200">
                Brand · NEERZ
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
                Web &amp; Interactive Design
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
                AI Exploration
              </span>
            </div>
          </motion.div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-xl p-6 transition-colors duration-300 hover:border-white/15 hover:bg-white/[0.04]"
                >
                  <Icon className={`h-5 w-5 ${pillar.accent} mb-4`} />
                  <h3 className="text-base font-medium text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
