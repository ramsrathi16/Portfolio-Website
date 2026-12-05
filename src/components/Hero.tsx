"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HERO_CONTENT, SITE_META } from "@/data/portfolio";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative mx-auto flex w-[90%] max-w-[1280px] flex-col items-center pt-24 pb-4 text-center sm:pt-28 sm:pb-5"
    >
      {/* Centered Editorial Headline with selective Yellow + Blue highlights */}
      <motion.h1
        {...fadeUp(0.1)}
        className="max-w-5xl text-4xl leading-[1.03] font-semibold tracking-[-0.035em] text-[#F5F5F5] sm:text-6xl lg:text-[4.5rem]"
      >
        {HERO_CONTENT.headlineTop}{" "}
        <span className="font-serif text-[1.12em] font-normal italic text-[#F5F5F5]">
          {HERO_CONTENT.headlineEmphasis}
        </span>{" "}
        {HERO_CONTENT.headlineEnd}
        <span className="accent-transition" style={{ color: "var(--accent-yellow)" }}>
          .
        </span>
      </motion.h1>

      <motion.p
        {...fadeUp(0.22)}
        className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-sm font-normal tracking-wide text-[#A1A1AA] sm:text-base"
      >
        <span
          className="accent-transition inline-block h-1.5 w-1.5 rotate-45"
          style={{ backgroundColor: "var(--accent-yellow)" }}
          aria-hidden="true"
        />
        <span className="text-[#F5F5F5]">{HERO_CONTENT.supportingLine}</span>
        <span className="text-[#3F3F46]">—</span>
        <span>
          <span
            className="accent-transition font-medium"
            style={{ color: "var(--accent-yellow)" }}
          >
            {SITE_META.videoExperience}
          </span>{" "}
          in Video Editing
        </span>
        <span className="text-[#3F3F46]">•</span>
        <span>
          <span
            className="accent-transition font-medium"
            style={{ color: "var(--accent-blue-light)" }}
          >
            {SITE_META.smmExperience}
          </span>{" "}
          in Social Media Management
        </span>
        <span
          className="accent-transition inline-block h-1.5 w-1.5 rotate-45"
          style={{ backgroundColor: "var(--accent-blue-light)" }}
          aria-hidden="true"
        />
      </motion.p>
    </section>
  );
}
