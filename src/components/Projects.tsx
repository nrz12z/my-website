"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles, X, Layers, Cpu, ExternalLink } from "lucide-react";
import { withBasePath } from "@/lib/paths";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: "WebGL" | "Systems" | "Product";
  year: string;
  client: string;
  summary: string;
  description: string;
  image: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  accent: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "aether-engine",
    index: "01",
    title: "Aether Engine",
    category: "WebGL",
    year: "2026",
    client: "Aether Labs",
    summary:
      "Real-time WebGPU volumetric shader studio & metallic ribbon physics engine.",
    description:
      "Designed and engineered a browser-native compute shader sandbox capable of simulating 1.2M anisotropic particles and brushed chrome refraction surfaces at a locked 120Hz refresh rate.",
    image: withBasePath("/projects/project-aether.jpg"),
    metrics: [
      { label: "Frame Budget", value: "8.3ms" },
      { label: "GPU Particles", value: "1.2M" },
      { label: "Recognition", value: "FWA / SOTD" },
    ],
    tags: ["WebGPU", "WGSL", "Three.js", "TypeScript"],
    accent: "from-sky-400/20 via-transparent to-amber-400/10",
  },
  {
    id: "kinetix-studio",
    index: "02",
    title: "Kinetix Studio",
    category: "Product",
    year: "2025",
    client: "Kinetix Audio",
    summary:
      "Spatial soundscape canvas and multi-layered acoustic telemetry interface.",
    description:
      "Built an interactive spatial mixing environment combining WebAudio FFT analyzers, frosted glass depth layers, and kinetic typography that responds organically to harmonic frequency shifts.",
    image: withBasePath("/projects/project-kinetix.jpg"),
    metrics: [
      { label: "Audio Latency", value: "< 4ms" },
      { label: "Active Creators", value: "48K+" },
      { label: "Recognition", value: "Awwwards SOTD" },
    ],
    tags: ["Next.js", "Framer Motion", "WebAudio", "GLSL"],
    accent: "from-cyan-400/20 via-transparent to-indigo-400/10",
  },
  {
    id: "vesper-os",
    index: "03",
    title: "Vesper OS",
    category: "Systems",
    year: "2025",
    client: "Vesper Dynamics",
    summary:
      "Node-based spatial operating surface & hardware-grade dark UI system.",
    description:
      "Architected a zero-compromise dark glassmorphic design system and tactile node-graph canvas engineered for real-time AI synthesis pipelines and low-light mastering suites.",
    image: withBasePath("/projects/project-vesper.jpg"),
    metrics: [
      { label: "Components", value: "140+" },
      { label: "Bundle Core", value: "18KB" },
      { label: "Accessibility", value: "WCAG AA" },
    ],
    tags: ["React", "Tailwind CSS", "Canvas 2D", "Design System"],
    accent: "from-zinc-300/20 via-transparent to-sky-400/10",
  },
  {
    id: "monolith-04",
    index: "04",
    title: "Monolith 04",
    category: "WebGL",
    year: "2024",
    client: "Biennale Digital",
    summary:
      "Architectural cybernetic exhibition featuring procedural light tunnels.",
    description:
      "Created an atmospheric virtual gallery driven by scroll-linked camera choreography, raymarched volumetric corridors, and custom post-processing bloom calibrated for cinema displays.",
    image: withBasePath("/projects/project-monolith.jpg"),
    metrics: [
      { label: "Visitors", value: "310K" },
      { label: "Avg. Session", value: "6m 42s" },
      { label: "Recognition", value: "Site of the Month" },
    ],
    tags: ["Three.js", "Custom Shaders", "Next.js", "Motion"],
    accent: "from-sky-300/20 via-transparent to-zinc-400/10",
  },
];

const CATEGORIES = ["All", "WebGL", "Product", "Systems"] as const;

export default function Projects() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section
      id="work"
      className="relative bg-[#121212] py-28 sm:py-36 px-6 sm:px-12 lg:px-20 border-t border-white/[0.06]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,rgba(125,211,252,0.08),transparent_65%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-sky-300 mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              <span>03 // Selected Case Studies</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-white">
              Engineered for impact.
            </h2>
            <p className="mt-4 max-w-xl text-sm sm:text-base text-zinc-400 leading-relaxed">
              A curated index of spatial web platforms, GPU-driven interactive
              installations, and high-craft digital product systems.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] backdrop-blur-md p-1.5 self-start lg:self-auto">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive ? "text-zinc-950" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseMove={handleCardMouseMove}
                onClick={() => setActiveProject(project)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.03] backdrop-blur-xl transition-all duration-500 hover:border-white/20 hover:bg-white/[0.05] shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
              >
                <div
                  className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "radial-gradient(520px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(125, 211, 252, 0.14), transparent 45%)",
                  }}
                />

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090B0E]">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-tr ${project.accent} opacity-60 mix-blend-screen`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/20 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="rounded-full border border-white/15 bg-black/55 backdrop-blur-md px-3 py-1 font-mono text-[11px] tracking-wider text-zinc-200">
                      {project.index} · {project.category.toUpperCase()}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/55 backdrop-blur-md text-white transition-all duration-300 group-hover:bg-white group-hover:text-zinc-950 group-hover:scale-105">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                <div className="relative p-6 sm:p-8">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-500 mb-2">
                    <span>{project.client}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white group-hover:text-sky-200 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed line-clamp-2">
                    {project.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div
          id="capabilities"
          className="mt-28 pt-16 border-t border-white/[0.07] grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-md p-6">
            <Layers className="h-5 w-5 text-sky-300 mb-4" />
            <h4 className="text-lg font-medium text-white">
              Scroll &amp; Motion Systems
            </h4>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Deterministic frame-scrubbing canvases, spring physics, and
              choreographed layout transitions tuned for zero layout shift.
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-md p-6">
            <Cpu className="h-5 w-5 text-amber-300 mb-4" />
            <h4 className="text-lg font-medium text-white">
              WebGL &amp; Real-Time Shaders
            </h4>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Custom GLSL / WGSL pipelines, procedural lighting, and instanced
              geometry optimized across desktop and mobile GPUs.
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-md p-6">
            <Sparkles className="h-5 w-5 text-zinc-200 mb-4" />
            <h4 className="text-lg font-medium text-white">
              Design-to-Production Craft
            </h4>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              End-to-end Next.js &amp; TypeScript architecture pairing editorial
              typography with accessible, resilient UI primitives.
            </p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-lg p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-[#12141A]/95 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
            >
              <button
                onClick={() => setActiveProject(null)}
                aria-label="Close case study modal"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 backdrop-blur-md text-zinc-300 hover:bg-white hover:text-zinc-950 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080B10]">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12141A] via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-8 -mt-8 relative">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-sky-300 mb-2">
                  <span>{activeProject.index}</span>
                  <span>·</span>
                  <span>{activeProject.client}</span>
                  <span>·</span>
                  <span>{activeProject.year}</span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                  {activeProject.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {activeProject.description}
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                  {activeProject.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        {metric.label}
                      </div>
                      <div className="mt-1 text-lg sm:text-xl font-semibold text-white">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    onClick={() => setActiveProject(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-zinc-950 hover:bg-sky-200 transition-colors"
                  >
                    <span>Request Breakdown</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
