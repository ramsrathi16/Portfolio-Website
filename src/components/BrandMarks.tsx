"use client";

import { motion, useReducedMotion } from "framer-motion";

interface WordmarkProps {
  className?: string;
  animate?: boolean;
  priority?: boolean;
}

/**
 * Renders Tejas Rathi's original extracted "tejasrathi." wordmark.
 * Preserves exact typography and proportions while allowing the final dot
 * to transition smoothly with the active accent CSS variable (--accent).
 */
export function Wordmark({ className = "", animate = false }: WordmarkProps) {
  const shouldReduceMotion = useReducedMotion();
  const skipMotion = !animate || shouldReduceMotion;

  return (
    <div
      className={`relative inline-block select-none ${className}`}
      aria-label="tejasrathi."
      role="img"
    >
      {/* Invisible aspect-ratio spacer matching exact 772x205 cropped wordmark */}
      <img
        src="/assets/logos/wordmark-light-body.png"
        alt="tejasrathi"
        draggable={false}
        className="invisible block h-auto w-full"
        width={772}
        height={205}
      />

      {/* Masked reveal for "tejasrathi" body */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        initial={skipMotion ? false : { clipPath: "inset(0 100% 0 0)", opacity: 0.4 }}
        animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src="/assets/logos/wordmark-light-body.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="block h-full w-full object-contain"
          width={772}
          height={205}
        />
      </motion.div>

      {/* Accent-responsive final dot masked from the exact original PNG dot */}
      <motion.div
        aria-hidden="true"
        className="accent-transition absolute inset-0"
        initial={skipMotion ? false : { scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: skipMotion ? 0 : 0.48,
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          backgroundColor: "var(--accent)",
          maskImage: "url('/assets/logos/wordmark-light-dot.png')",
          WebkitMaskImage: "url('/assets/logos/wordmark-light-dot.png')",
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          transformOrigin: "96% 74%",
        }}
      />
    </div>
  );
}

interface MonogramProps {
  className?: string;
}

/**
 * Renders Tejas Rathi's original extracted "tr" monogram.
 */
export function Monogram({ className = "h-7 w-auto" }: MonogramProps) {
  return (
    <img
      src="/assets/logos/monogram-light.png"
      alt="tr monogram"
      draggable={false}
      width={330}
      height={301}
      className={`block select-none object-contain ${className}`}
    />
  );
}
