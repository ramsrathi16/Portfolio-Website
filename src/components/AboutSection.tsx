"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { User } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/portfolio";

function CursorPointerIcon({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 3.5L18.5 11.2L12.3 13.1L9.6 19L5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [supportsHover, setSupportsHover] = useState<boolean | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateHoverSupport = () => setSupportsHover(mediaQuery.matches);
    updateHoverSupport();

    mediaQuery.addEventListener("change", updateHoverSupport);
    return () => mediaQuery.removeEventListener("change", updateHoverSupport);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const { scrollYProgress: portraitScrollProgress } = useScroll({
    target: portraitRef,
    offset: ["start end", "end start"],
  });

  const mobileGrayscale = useTransform(
    portraitScrollProgress,
    [0.18, 0.42, 0.58, 0.82],
    [1, 0, 0, 1]
  );
  const mobileScale = useTransform(
    portraitScrollProgress,
    [0.18, 0.42, 0.58, 0.82],
    [1, 1.03, 1.03, 1]
  );
  const mobileFilter = useMotionTemplate`grayscale(${mobileGrayscale}) contrast(1.1)`;

  const isTouchMode = supportsHover === false;

  return (
    <section
      id="about"
      ref={containerRef}
      className="mx-auto w-[90%] max-w-[1280px] border-t border-[#26252E] py-20 sm:py-28"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Editorial Copy directly on black */}
        <motion.div
          data-cta-avoid="true"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center space-y-6 text-center lg:col-span-7 lg:items-start lg:text-left"
        >
          <span className="inline-block text-[11px] font-medium uppercase tracking-[0.2em] text-[#A19DAA]">
            About
          </span>

          <h2 className="text-4xl font-semibold tracking-[-0.03em] text-[#F0EDF9] sm:text-5xl">
            {ABOUT_CONTENT.heading}{" "}
            <span className="font-serif text-[1.08em] font-normal italic">
              {ABOUT_CONTENT.headingEmphasis}
            </span>
          </h2>

          <p className="max-w-xl text-xl leading-relaxed font-normal text-[#F0EDF9] sm:text-2xl">
            {ABOUT_CONTENT.description}
          </p>

          <p className="max-w-lg text-base leading-relaxed text-[#B8B4C2]">
            {ABOUT_CONTENT.supporting}
          </p>

          <div className="flex flex-wrap justify-center gap-2.5 pt-2 lg:justify-start">
            {ABOUT_CONTENT.tags.map((tag) => (
              <span
                key={tag}
                className="surface-3d surface-3d-interactive rounded-full px-3.5 py-1.5 text-xs font-medium text-[#F5F5F5]"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right: Portrait Slot with Monochrome Treatment + Viewfinder Keyframe Brackets */}
        <div className="lg:col-span-5">
          <motion.div
            style={shouldReduceMotion ? undefined : { y: portraitY }}
            className="group relative mx-auto max-w-sm lg:ml-auto lg:mr-0"
          >
            <div ref={portraitRef} className="relative">
              {/* Viewfinder / Keyframe Corner Reticles */}
              <span
                aria-hidden="true"
                className={`accent-transition pointer-events-none absolute -top-2 -left-2 h-4 w-4 border-t border-l border-white/20 ${
                  isTouchMode ? "" : "group-hover:border-[var(--accent-readable)]"
                }`}
              />
              <span
                aria-hidden="true"
                className={`accent-transition pointer-events-none absolute -top-2 -right-2 h-4 w-4 border-t border-r border-white/20 ${
                  isTouchMode ? "" : "group-hover:border-[var(--accent-readable)]"
                }`}
              />
              <span
                aria-hidden="true"
                className={`accent-transition pointer-events-none absolute -bottom-2 -left-2 h-4 w-4 border-b border-l border-white/20 ${
                  isTouchMode ? "" : "group-hover:border-[var(--accent-readable)]"
                }`}
              />
              <span
                aria-hidden="true"
                className={`accent-transition pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 border-b border-r border-white/20 ${
                  isTouchMode ? "" : "group-hover:border-[var(--accent-readable)]"
                }`}
              />

              <div className="surface-3d surface-3d-interactive overflow-hidden rounded-2xl">
                {ABOUT_CONTENT.portraitUrl ? (
                  isTouchMode ? (
                    <motion.img
                      src={ABOUT_CONTENT.portraitUrl}
                      alt="Tejas Rathi portrait"
                      loading="lazy"
                      style={
                        shouldReduceMotion
                          ? undefined
                          : { filter: mobileFilter, scale: mobileScale }
                      }
                      className={
                        shouldReduceMotion
                          ? "aspect-[3/4] w-full object-cover contrast-110"
                          : "aspect-[3/4] w-full object-cover will-change-transform"
                      }
                    />
                  ) : (
                    <img
                      src={ABOUT_CONTENT.portraitUrl}
                      alt="Tejas Rathi portrait"
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover grayscale contrast-110 transition-all duration-500 motion-reduce:transition-none group-hover:scale-[1.02] motion-reduce:group-hover:scale-100 group-hover:grayscale-0"
                    />
                  )
                ) : (
                <div className="editorial-placeholder-grid flex aspect-[3/4] flex-col items-center justify-between bg-[#0A0A0D] p-6 text-center">
                  <div className="flex w-full items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#A19DAA]">
                    <span>Frame 001</span>
                    <span>3:4</span>
                  </div>

                  <div className="flex flex-col items-center gap-3">
                    <div className="accent-transition flex h-12 w-12 items-center justify-center rounded-full border border-[#26252E] bg-black text-[#A19DAA] group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent)]">
                      <User className="h-5 w-5" />
                    </div>
                    <p className="max-w-[200px] text-xs leading-relaxed text-[#A19DAA]">
                      Add your portrait image in{" "}
                      <code className="text-[#F0EDF9]">public/assets/portrait/</code> and set{" "}
                      <code className="text-[#F0EDF9]">portraitUrl</code> in{" "}
                      <code className="text-[#F0EDF9]">portfolio.ts</code>.
                    </p>
                  </div>

                    <div className="flex items-center gap-2">
                      <span
                        className="accent-transition h-1.5 w-1.5 rotate-45"
                        style={{ backgroundColor: "var(--accent)" }}
                      />
                      <div className="h-[1px] w-12 bg-[#26252E]" />
                      <span
                        className="accent-transition h-1.5 w-1.5 rotate-45"
                        style={{ backgroundColor: "var(--accent)" }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {ABOUT_CONTENT.portraitUrl && (
              <p className="desktop-hover-only mt-3 items-center justify-center gap-1.5 text-center text-[11.5px] italic text-[#A19DAA]/85 select-none">
                <CursorPointerIcon className="animate-cursor-float h-3 w-3 shrink-0" />
                <span>Hover to see the magic ✨</span>
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
