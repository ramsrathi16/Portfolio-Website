"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { HERO_CONTENT } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";

/**
 * Floating "Let's work together" CTA anchored cleanly in the bottom-right corner.
 * Appears only after scrolling past the hero and hides automatically whenever
 * #contact is in view or any [data-cta-avoid] content block intersects its footprint.
 */
export function FloatingCta() {
  const shouldReduceMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const evaluateVisibility = () => {
      // Show only after scrolling past the initial fold
      if (window.scrollY < 260) {
        setVisible(false);
        return;
      }

      const contactEl = document.getElementById("contact");
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      if (contactEl) {
        const cRect = contactEl.getBoundingClientRect();
        if (cRect.top < vh * 0.88 && cRect.bottom > 0) {
          setVisible(false);
          return;
        }
      }

      const ctaW = vw < 640 ? 172 : 190;
      const ctaH = vw < 640 ? 44 : 48;
      const marginRight = vw < 640 ? 16 : 24;
      const marginBottom = vw < 640 ? 16 : 24;

      const ctaLeft = vw - marginRight - ctaW - 10;
      const ctaRight = vw - marginRight + 10;
      const ctaTop = vh - marginBottom - ctaH - 10;
      const ctaBottom = vh - marginBottom + 10;

      const avoidNodes = document.querySelectorAll<HTMLElement>("[data-cta-avoid]");
      for (const node of avoidNodes) {
        const r = node.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        const hitsHorizontally = r.left < ctaRight && r.right > ctaLeft;
        const hitsVertically = r.top < ctaBottom && r.bottom > ctaTop;
        if (hitsHorizontally && hitsVertically) {
          setVisible(false);
          return;
        }
      }

      setVisible(true);
    };

    const scheduleCheck = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(evaluateVisibility);
    };

    evaluateVisibility();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });

    const observer = new MutationObserver(scheduleCheck);
    const panel = document.getElementById("work");
    if (panel) {
      observer.observe(panel, { childList: true, subtree: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      observer.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={wrapperRef}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 z-30 sm:right-6"
          style={{
            bottom: "max(1rem, env(safe-area-inset-bottom, 0px))",
          }}
        >
          <MagneticButton
            href="#contact"
            ariaLabel="Jump to contact section — Let's work together"
            className="btn-tactile group inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5] sm:px-5 sm:py-2.5 sm:text-[13px]"
          >
            <span>{HERO_CONTENT.primaryCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
