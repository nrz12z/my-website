
"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  motion,
  AnimatePresence,
} from "framer-motion";
import Overlay from "./Overlay";

const TOTAL_FRAMES = 40;

const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/my-website" : "";

const getFramePath = (index: number): string => {
  const frameNumber = String(index + 1).padStart(3, "0");
  return `${BASE_PATH}/sequence/ezgif-frame-${frameNumber}.png`;
};

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array(TOTAL_FRAMES).fill(null)
  );
  const currentFrameRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isFirstFrameReady, setIsFirstFrameReady] = useState(false);
  const [activeFrameDisplay, setActiveFrameDisplay] = useState(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 36,
    restDelta: 0.0005,
  });

  const frameIndexMotion = useTransform(
    smoothProgress,
    [0, 1],
    [0, TOTAL_FRAMES - 1]
  );

  const exitVignetteOpacity = useTransform(scrollYProgress, [0.88, 1], [0, 1]);

  const renderFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = imagesRef.current[index - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[index + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;

    const cropY = 4;
    const srcW = img.naturalWidth;
    const srcH = Math.max(1, img.naturalHeight - cropY * 2);

    const scale = Math.max(cw / srcW, ch / srcH);
    const drawW = srcW * scale;
    const drawH = srcH * scale;
    const drawX = (cw - drawW) * 0.5;
    const drawY = (ch - drawH) * 0.45;

    ctx.fillStyle = "#080B10";
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, 0, cropY, srcW, srcH, drawX, drawY, drawW, drawH);
  }, []);

  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    renderFrame(currentFrameRef.current);
  }, [renderFrame]);

  useEffect(() => {
    let isCancelled = false;
    let loadedCount = 0;

    const preloadFrame = (idx: number) => {
      const img = new Image();
      img.decoding = "async";
      img.src = getFramePath(idx);

      const onReady = () => {
        if (isCancelled) return;
        imagesRef.current[idx] = img;
        loadedCount += 1;
        setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));

        if (idx === 0) {
          setIsFirstFrameReady(true);
          renderFrame(0);
        } else if (currentFrameRef.current === idx) {
          renderFrame(idx);
        }
      };

      img.onload = () => {
        if (typeof img.decode === "function") {
          img.decode().then(onReady).catch(onReady);
        } else {
          onReady();
        }
      };

      img.onerror = () => {
        if (isCancelled) return;
        loadedCount += 1;
        setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
      };
    };

    preloadFrame(0);
    for (let i = 1; i < TOTAL_FRAMES; i++) {
      preloadFrame(i);
    }

    return () => {
      isCancelled = true;
    };
  }, [renderFrame]);

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [handleResize]);

  useMotionValueEvent(frameIndexMotion, "change", (latest) => {
    const nextIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.round(latest))
    );

    if (nextIndex !== currentFrameRef.current) {
      currentFrameRef.current = nextIndex;
      setActiveFrameDisplay(nextIndex + 1);

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(() => {
        renderFrame(nextIndex);
        rafRef.current = null;
      });
    }
  });

  return (
    <section
      ref={containerRef}
      aria-label="Interactive 3D Scrollytelling Sequence"
      className="relative h-[500vh] w-full bg-[#080B10]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#080B10]">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full block select-none"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080B10]/55 via-transparent to-[#080B10]/70" />
        <div className="pointer-events-none absolute inset-0 bg-[#080B10]/30 sm:bg-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(8,11,16,0.72)_100%)]" />

        <motion.div
          style={{ opacity: exitVignetteOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-[#121212]"
        />

        <AnimatePresence>
          {!isFirstFrameReady && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#080B10]"
            >
              <div className="flex flex-col items-center gap-4">
                <span className="font-mono text-xs tracking-[0.28em] text-zinc-400 uppercase">
                  Initializing Sequence
                </span>
                <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full bg-gradient-to-r from-sky-300 via-white to-amber-300"
                    initial={{ width: "0%" }}
                    animate={{ width: `${loadProgress}%` }}
                    transition={{ ease: "easeOut", duration: 0.2 }}
                  />
                </div>
                <span className="font-mono text-[11px] text-zinc-500">
                  {loadProgress}%
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Overlay
          scrollYProgress={scrollYProgress}
          activeFrame={activeFrameDisplay}
          totalFrames={TOTAL_FRAMES}
          loadProgress={loadProgress}
        />
      </div>
    </section>
  );
}
