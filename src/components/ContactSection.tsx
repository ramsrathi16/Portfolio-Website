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

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92a11.84 11.84 0 0 0-3.47-8.42Zm-8.46 18.33h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.87 9.87 0 0 1-1.51-5.27c0-5.46 4.44-9.9 9.9-9.9a9.84 9.84 0 0 1 7.01 2.9 9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.9-9.92 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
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
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_INFO.email}`}
              target="_blank"
              rel="noreferrer"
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
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="social-pill social-pill--whatsapp group"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </a>

            <a
              href={CONTACT_INFO.bookingUrl}
              target="_blank"
              rel="noreferrer"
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
