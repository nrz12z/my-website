"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "OVERVIEW", href: "#sequence" },
  { label: "ABOUT", href: "#about" },
  { label: "APPLICATIONS", href: "#applications" },
  { label: "PROJECTS", href: "#work" },
  { label: "SERVICES", href: "#services" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 pt-4 sm:pt-6 pointer-events-none"
    >
      <nav className="mx-auto max-w-7xl flex items-center justify-between rounded-full border border-white/[0.08] bg-[#0B0E14]/65 backdrop-blur-xl px-4 sm:px-6 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.45)] pointer-events-auto">
        <a
          href="#"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-white"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-300" />
          </span>
          <span className="font-semibold tracking-tight">NEERZ</span>
          <span className="hidden sm:inline font-mono text-[11px] text-zinc-500">
            / NEERZ THAPA
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7 text-xs font-medium tracking-wide text-zinc-400">
          {NAV_LINKS.slice(1).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 sm:px-4 py-1.5 text-xs font-medium text-white hover:bg-white hover:text-zinc-950 transition-all duration-300"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle mobile navigation"
            className="md:hidden flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden mx-auto max-w-7xl mt-2 rounded-2xl border border-white/10 bg-[#0B0E14]/90 backdrop-blur-xl p-4 shadow-[0_16px_40px_rgba(0,0,0,0.65)] pointer-events-auto"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5 font-mono text-xs tracking-wider text-zinc-200 hover:bg-white/[0.08] hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
