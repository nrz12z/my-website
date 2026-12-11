"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Layout, Sparkles, Monitor, Layers } from "lucide-react";

const SERVICES = [
  {
    icon: Sparkles,
    title: "Personal Portfolio Websites",
    description:
      "Distinctive, memorable digital identities tailored for creators, developers, and independent professionals.",
  },
  {
    icon: Globe,
    title: "Business Websites",
    description:
      "Clean, credible web presences engineered to communicate clearly and represent modern brands online.",
  },
  {
    icon: Layout,
    title: "Modern Landing Pages",
    description:
      "Focused product and launch pages built around sharp visual hierarchy, speed, and responsive layout.",
  },
  {
    icon: Layers,
    title: "Creative Interactive Websites",
    description:
      "Scroll-driven storytelling, motion choreography, and tactile interfaces that stand apart from templates.",
  },
  {
    icon: Monitor,
    title: "Custom Web Application Design",
    description:
      "Thoughtful product UI and frontend architecture for practical tools, dashboards, and interactive web apps.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative bg-[#121212] py-24 sm:py-32 px-6 sm:px-12 lg:px-20 border-t border-white/[0.06]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.05),transparent_65%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-amber-300/90 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
              <span>04 // Website Design Services</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-white">
              Have an Idea? Let&apos;s Build It.
            </h2>
            <p className="mt-4 max-w-2xl text-sm sm:text-base text-zinc-400 leading-relaxed">
              Available for select collaborations—bringing together modern web
              development, interactive motion, and clean product design.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 self-start lg:self-auto rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-zinc-950 hover:bg-sky-200 transition-colors"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-xl p-7 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.045]"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sky-300 group-hover:text-white transition-colors">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-lg font-medium tracking-tight text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-col justify-between rounded-2xl border border-sky-300/20 bg-gradient-to-br from-sky-400/[0.08] via-white/[0.02] to-amber-300/[0.06] backdrop-blur-xl p-7"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">
                Start a Project
              </span>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                Ready to shape something new?
              </h3>
              <p className="mt-2.5 text-sm text-zinc-300/85 leading-relaxed">
                Share what you&apos;re building and let&apos;s explore the best
                way to bring it to life on the web.
              </p>
            </div>
            <div className="mt-6">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white hover:text-zinc-950 transition-all duration-300"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
