"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Calendar, Check, Copy, Mail } from "lucide-react";
import { CONTACT_INFO } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";

function GmailEnvelopeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 7.5V18a1.5 1.5 0 0 0 1.5 1.5H7V11.2l5 3.6 5-3.6v8.3h2.5A1.5 1.5 0 0 0 21 18V7.5l-9 6.4-9-6.4Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M21 6.5a1.5 1.5 0 0 0-2.4-1.2L12 10 5.4 5.3A1.5 1.5 0 0 0 3 6.5v1l9 6.4 9-6.4v-1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_INFO.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = CONTACT_INFO.email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto w-[90%] max-w-[1280px] scroll-mt-24 border-t border-white/[0.08] pt-28 pb-24 text-center sm:pt-36 sm:pb-32"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center space-y-8">
        <span className="inline-block text-[11px] font-medium uppercase tracking-[0.2em] text-[#A1A1AA]">
          Contact
        </span>

        <h2 className="text-5xl leading-[1.0] font-semibold tracking-[-0.035em] text-[#F5F5F5] sm:text-7xl lg:text-[5.25rem]">
          Let&apos;s make something{" "}
          <span className="font-serif text-[1.08em] font-normal italic">
            worth watching
          </span>
          <span className="accent-transition" style={{ color: "var(--accent-readable)" }}>
            .
          </span>
        </h2>

        {/* Dimensional Email Copy Pill */}
        <div className="pt-1">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="surface-3d surface-3d-interactive group inline-flex cursor-pointer items-center gap-3 rounded-full px-5 py-3 text-sm font-medium text-[#F5F5F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-readable)]"
          >
            <Mail
              className="accent-transition h-4 w-4"
              style={{ color: "var(--accent-readable)" }}
            />
            <span>{CONTACT_INFO.email}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0B0D] px-2.5 py-1 text-[11px] text-[#A1A1AA]">
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="inline-flex items-center gap-1 text-[var(--accent-readable)]"
                  >
                    <Check className="h-3 w-3" />
                    Copied
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-1 group-hover:text-[#F5F5F5]"
                  >
                    <Copy className="h-3 w-3" />
                    Copy
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </button>
        </div>

        {/* Tactile Primary CTA + Brand-Specific Social Hover Pills */}
        <div className="flex flex-col items-center gap-7 pt-2">
          <MagneticButton
            href={`mailto:${CONTACT_INFO.email}`}
            className="btn-tactile group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
          >
            <span>Let&apos;s work together</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="social-pill social-pill--gmail group"
            >
              <GmailEnvelopeIcon className="h-4 w-4 shrink-0" />
              <span>Email me</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </a>

            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="social-pill social-pill--instagram group"
            >
              <InstagramIcon className="h-4 w-4 shrink-0" />
              <span>Instagram</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </a>

            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="social-pill social-pill--linkedin group"
            >
              <LinkedInIcon className="h-4 w-4 shrink-0" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </a>

            <a
              href={CONTACT_INFO.bookingUrl}
              className="social-pill social-pill--accent group"
            >
              <Calendar className="h-4 w-4 shrink-0" />
              <span>Book a call</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
