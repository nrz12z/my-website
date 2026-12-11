"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  ArrowUpRight,
  Mail,
  Instagram,
  Send,
} from "lucide-react";

const CONTACT_EMAIL = "neerzthapa1@gmail.com";
const INSTAGRAM_HANDLE = "@yours_nrzz";
const INSTAGRAM_URL = "https://www.instagram.com/yours_nrzz/";

const INQUIRY_TYPES = [
  "Personal Portfolio Website",
  "Business Website",
  "Modern Landing Page",
  "Creative Interactive Website",
  "Custom Web Application Design",
];

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[NEERZ Inquiry] ${inquiryType}${name ? ` — ${name}` : ""}`
    );
    const body = encodeURIComponent(
      `Name: ${name || "Not provided"}\nEmail: ${
        senderEmail || "Not provided"
      }\nProject Type: ${inquiryType}\n\nProject Details:\n${message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#0B0D11] border-t border-white/[0.07] px-6 sm:px-12 lg:px-20 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(125,211,252,0.06),transparent_65%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-300">
              05 // Contact
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-white leading-[1.03]">
              Let&apos;s start a conversation.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
              Reach out directly for website design inquiries, creative
              collaborations, or custom web application ideas.
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md px-5 py-3 text-sm font-medium text-white hover:border-sky-300/50 hover:bg-white/[0.08] transition-all"
                >
                  <Mail className="h-4 w-4 text-sky-300" />
                  <span>{CONTACT_EMAIL}</span>
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4 text-zinc-400 group-hover:text-white transition-colors" />
                  )}
                </button>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-sky-200 transition-colors"
                >
                  <span>Direct Email</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.03] px-5 py-3 text-sm font-medium text-zinc-200 hover:border-white/25 hover:bg-white/[0.07] hover:text-white transition-all"
                >
                  <Instagram className="h-4 w-4 text-amber-300" />
                  <span>Instagram · {INSTAGRAM_HANDLE}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-3xl border border-white/[0.09] bg-white/[0.025] backdrop-blur-xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                  Website Project Inquiry
                </span>
                <h3 className="mt-1 text-xl font-semibold text-white">
                  Tell me about your project
                </h3>
              </div>
            </div>

            <div className="mb-6">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2.5">
                Project Type
              </label>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_TYPES.map((type) => {
                  const active = inquiryType === type;
                  return (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setInquiryType(type)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                        active
                          ? "border-white bg-white text-zinc-950"
                          : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Your Name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-sky-300/60 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="inquiry-email"
                  className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Your Email
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@domain.com"
                  required
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-sky-300/60 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="mb-6">
              <label
                htmlFor="inquiry-message"
                className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2"
              >
                Project Brief
              </label>
              <textarea
                id="inquiry-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your goals, timeline, or idea..."
                required
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-sky-300/60 focus:outline-none transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-sky-200 transition-colors"
              >
                <span>{submitted ? "Email Draft Opened" : "Send Inquiry"}</span>
                {submitted ? (
                  <Check className="h-4 w-4 text-emerald-700" />
                ) : (
                  <Send className="h-3.5 w-3.5" />
                )}
              </button>

              <span className="font-mono text-[11px] text-zinc-500">
                Opens your email client pre-filled with your inquiry
              </span>
            </div>
          </motion.form>
        </div>

        <div className="mt-20 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <span>© 2026 NEERZ · NEERZ THAPA.</span>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-white transition-colors">
              ABOUT
            </a>
            <a href="#applications" className="hover:text-white transition-colors">
              APPLICATIONS
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              SERVICES
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              INSTAGRAM
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
