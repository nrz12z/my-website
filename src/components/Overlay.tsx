"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
  activeFrame: number;
  totalFrames: number;
  loadProgress: number;
}

export default function Overlay({
  scrollYProgress,
  activeFrame,
  totalFrames,
  loadProgress,
}: OverlayProps) {
  const section1Opacity = useTransform(scrollYProgress, [0, 0.12, 0.21], [1, 1, 0]);
  const section1Y = useTransform(scrollYProgress, [0, 0.21], [0, -80]);
  const section1Scale = useTransform(scrollYProgress, [0, 0.21], [1, 0.96]);

  const section2Opacity = useTransform(
    scrollYProgress,
    [0.18, 0.26, 0.39, 0.47],
    [0, 1, 1, 0]
  );
  const section2Y = useTransform(scrollYProgress, [0.18, 0.47], [70, -70]);

  const section3Opacity = useTransform(
    scrollYProgress,
    [0.5, 0.58, 0.73, 0.83],
    [0, 1, 1, 0]
  );
  const section3Y = useTransform(scrollYProgress, [0.5, 0.83], [70, -70]);

  const section4Opacity = useTransform(
    scrollYProgress,
    [0.83, 0.9, 0.98],
    [0, 1, 0.2]
  );
  const section4Y = useTransform(scrollYProgress, [0.83, 0.98], [30, -10]);

  const cueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-6 sm:px-12 lg:px-20 py-10">
      <div className="h-12" />

      <div className="relative flex-1 flex items-center justify-center">
        {/* SECTION 1 (0% scroll) — Center */}
        <motion.div
          style={{
            opacity: section1Opacity,
            y: section1Y,
            scale: section1Scale,
          }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 backdrop-blur-md px-3.5 py-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.22em] text-zinc-200">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
            <span>NEERZ · Digital Creator</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-[-0.04em] leading-[0.95] text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.85)]">
            Neerz Thapa.
            <span className="block mt-2 bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Creative Developer.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-sm sm:text-base text-zinc-300/90 font-normal leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            Building creative digital experiences, interactive web applications,
            and AI-powered products under NEERZ.
          </p>
        </motion.div>

        {/* SECTION 2 (30% scroll) — Left Aligned */}
        <motion.div
          style={{ opacity: section2Opacity, y: section2Y }}
          className="absolute inset-y-0 left-0 flex flex-col justify-center max-w-xl lg:max-w-2xl text-left"
        >
          <span className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-amber-300/90">
            01 // Spatial Motion &amp; Craft
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] leading-[1.03] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)]">
            I build digital
            <span className="block text-zinc-300">experiences.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm sm:text-base text-zinc-300/85 leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            Real-time WebGL shaders, scroll-choreographed storytelling, and
            fluid interfaces engineered to stay locked at 60fps.
          </p>
        </motion.div>

        {/* SECTION 3 (60% scroll) — Right Aligned */}
        <motion.div
          style={{ opacity: section3Opacity, y: section3Y }}
          className="absolute inset-y-0 right-0 flex flex-col justify-center items-end max-w-xl lg:max-w-2xl text-right"
        >
          <span className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-sky-300/95">
            02 // Architecture &amp; Precision
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] leading-[1.03] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.95)]">
            Bridging design
            <span className="block bg-gradient-to-l from-sky-200 via-white to-zinc-400 bg-clip-text text-transparent">
              and engineering.
            </span>
          </h2>
          <p className="mt-4 max-w-md text-sm sm:text-base text-zinc-300/85 leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            Transforming kinetic visual direction into deterministic,
            type-safe production code without compromise.
          </p>
        </motion.div>

        {/* SECTION 4 (End of sequence cue) */}
        <motion.div
          style={{ opacity: section4Opacity, y: section4Y }}
          className="absolute bottom-14 inset-x-0 flex flex-col items-center text-center"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-sky-300">
            03 // Selected Works
          </span>
          <p className="mt-2 text-lg sm:text-xl font-medium tracking-tight text-white">
            Explore Case Studies Below
          </p>
        </motion.div>
      </div>

      {/* Bottom HUD Bar */}
      <div className="relative flex items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-zinc-400">
            <span>
              FRAME {String(activeFrame).padStart(2, "0")} /{" "}
              {String(totalFrames).padStart(2, "0")}
            </span>
            {loadProgress < 100 && (
              <span className="text-sky-300/80">BUFFER {loadProgress}%</span>
            )}
          </div>
          <div className="h-[2px] w-28 sm:w-40 overflow-hidden rounded-full bg-white/15">
            <motion.div
              style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }}
              className="h-full w-full bg-gradient-to-r from-amber-300 via-white to-sky-300"
            />
          </div>
        </div>

        <motion.div
          style={{ opacity: cueOpacity }}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-black/50 backdrop-blur-md px-3.5 sm:px-4 py-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.2em] text-zinc-200"
        >
          <span className="sm:hidden">Scroll</span>
          <span className="hidden sm:inline">Scroll to Explore</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-sky-300" />
        </motion.div>

        <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-300/80" />
          <span>CANVAS 2D · 60FPS</span>
        </div>
      </div>
    </div>
  );
}
