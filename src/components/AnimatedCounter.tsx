"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface AnimatedCounterProps {
  valueDisplay: string;
  countTo?: number;
  prefix?: string;
  suffix?: string;
}

export function AnimatedCounter({
  valueDisplay,
  countTo,
  prefix = "",
  suffix = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(
    countTo !== undefined ? `${prefix}0${suffix}` : valueDisplay
  );

  useEffect(() => {
    if (countTo === undefined || shouldReduceMotion) {
      setDisplay(valueDisplay);
      return;
    }
    if (!inView) return;

    const durationMs = 1100;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * countTo);
      setDisplay(`${prefix}${current}${suffix}`);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(valueDisplay);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, countTo, prefix, suffix, valueDisplay, shouldReduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
