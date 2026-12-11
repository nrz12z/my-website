"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Clock, Compass, BookOpen } from "lucide-react";
import { withBasePath } from "@/lib/paths";

interface ApplicationItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  status: string;
  statusTone: "live" | "dev" | "concept";
  image?: string;
  url?: string;
  tags: string[];
  featured?: boolean;
}

const APPLICATIONS: ApplicationItem[] = [
  {
    id: "heartnote",
    index: "01",
    title: "HeartNote",
    subtitle: "Interactive Proposal Web Application",
    description:
      "A web application for creating interactive romantic proposals, allowing users to craft and share personalized proposal experiences online.",
    status: "Existing Deployed Project",
    statusTone: "live",
    image: withBasePath("/projects/app-heartnote.jpg"),
    url: "https://proposal-app-g076.netlify.app/",
    tags: ["Interactive Web App", "Personalized Experiences", "Live Deployment"],
    featured: true,
  },
  {
    id: "aura",
    index: "02",
    title: "AURA",
    subtitle: "Planned Personal AI Assistant",
    description:
      "A planned personal AI assistant project built around voice interaction, personal computer assistance, and connected-device capabilities.",
    status: "In Development",
    statusTone: "dev",
    image: withBasePath("/projects/app-aura.jpg"),
    tags: ["Voice Interaction", "Desktop Assistance", "Connected Devices"],
  },
  {
    id: "esasa-educonnect",
    index: "03",
    title: "eSASA EduConnect",
    subtitle: "Education Access Concept",
    description:
      "An education-focused application concept intended to support students and make educational resources and guidance easier to access.",
    status: "Concept / Development",
    statusTone: "concept",
    tags: ["Student Support", "Educational Access", "Product Concept"],
  },
];

function StatusBadge({
  status,
  tone,
}: {
  status: string;
  tone: ApplicationItem["statusTone"];
}) {
  const styles =
    tone === "live"
      ? "border-emerald-400/30 bg-emerald-500/15 text-emerald-300"
      : tone === "dev"
      ? "border-sky-300/30 bg-sky-400/15 text-sky-200"
      : "border-amber-300/25 bg-amber-400/10 text-amber-200";

  const dotColor =
    tone === "live"
      ? "bg-emerald-400"
      : tone === "dev"
      ? "bg-sky-300"
      : "bg-amber-300";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border backdrop-blur-md px-3.5 py-1 font-mono text-[11px] tracking-wide ${styles}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
      <span>{status}</span>
    </span>
  );
}

function EduConnectConceptVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#090B0E] flex items-center justify-center p-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(125,211,252,0.16),transparent_65%)]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative flex items-center justify-center gap-4 sm:gap-6">
        <div className="h-24 w-20 sm:h-28 sm:w-24 -rotate-6 rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-xl p-3 shadow-2xl flex flex-col justify-between">
          <span className="h-1.5 w-8 rounded-full bg-sky-300/60" />
          <div className="space-y-1.5">
            <span className="block h-1 w-full rounded bg-white/15" />
            <span className="block h-1 w-3/4 rounded bg-white/10" />
          </div>
        </div>
        <div className="relative z-10 h-28 w-24 sm:h-32 sm:w-28 rounded-2xl border border-sky-300/35 bg-white/[0.06] backdrop-blur-2xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.7)] flex flex-col items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-300/30 bg-sky-400/10 text-sky-200">
            <BookOpen className="h-5 w-5" />
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-300 uppercase">
            eSASA
          </span>
        </div>
        <div className="h-24 w-20 sm:h-28 sm:w-24 rotate-6 rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-xl p-3 shadow-2xl flex flex-col justify-between">
          <span className="h-1.5 w-8 rounded-full bg-amber-300/60" />
          <div className="space-y-1.5">
            <span className="block h-1 w-full rounded bg-white/15" />
            <span className="block h-1 w-2/3 rounded bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Applications() {
  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  const featuredApp = APPLICATIONS[0];
  const secondaryApps = APPLICATIONS.slice(1);

  return (
    <section
      id="applications"
      className="relative bg-[#121212] py-20 sm:py-28 px-6 sm:px-12 lg:px-20 border-t border-white/[0.06]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(125,211,252,0.07),transparent_65%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-sky-300 mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            <span>02 // My Applications</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-white">
            Things I&apos;ve Built.
          </h2>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-zinc-400 leading-relaxed">
            Live web applications and early-stage product explorations spanning
            interactive storytelling, AI assistance, and student access.
          </p>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleCardMouseMove}
          className="group relative mb-8 overflow-hidden rounded-3xl border border-white/[0.09] bg-white/[0.03] backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-all duration-500 hover:border-white/20"
        >
          <div
            className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background:
                "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(251, 191, 36, 0.12), transparent 45%)",
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="relative lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#090B0E]">
              {featuredApp.image && (
                <img
                  src={featuredApp.image}
                  alt={`${featuredApp.title} preview`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#121212]/90 hidden lg:block" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent lg:hidden" />

              <div className="absolute top-5 left-5">
                <StatusBadge
                  status={featuredApp.status}
                  tone={featuredApp.statusTone}
                />
              </div>
            </div>

            <div className="relative lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                  {featuredApp.index} · {featuredApp.subtitle}
                </div>
                <h3 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  {featuredApp.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {featuredApp.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featuredApp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {featuredApp.url && (
                <div className="mt-8 pt-6 border-t border-white/[0.07]">
                  <a
                    href={featuredApp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs sm:text-sm font-semibold text-zinc-950 hover:bg-amber-200 transition-colors"
                  >
                    <span>Visit App</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </motion.article>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {secondaryApps.map((app, idx) => (
            <motion.article
              key={app.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              onMouseMove={handleCardMouseMove}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.03] backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-all duration-500 hover:border-white/20 hover:bg-white/[0.045]"
            >
              <div
                className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "radial-gradient(520px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(125, 211, 252, 0.14), transparent 45%)",
                }}
              />

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090B0E]">
                {app.image ? (
                  <img
                    src={app.image}
                    alt={`${app.title} preview`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <EduConnectConceptVisual />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/20 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <StatusBadge status={app.status} tone={app.statusTone} />
                  <span className="rounded-full border border-white/10 bg-black/50 backdrop-blur-md px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                    {app.index}
                  </span>
                </div>
              </div>

              <div className="relative flex-1 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs text-zinc-500 mb-2">
                    {app.subtitle}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    {app.title}
                  </h3>
                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                    {app.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-2 mb-5">
                    {app.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/[0.06] flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {app.statusTone === "dev" ? (
                      <>
                        <Clock className="h-3.5 w-3.5 text-sky-300/80" />
                        <span>Active Exploration · No Public Release Yet</span>
                      </>
                    ) : (
                      <>
                        <Compass className="h-3.5 w-3.5 text-amber-300/80" />
                        <span>Early Concept &amp; Architecture Phase</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
