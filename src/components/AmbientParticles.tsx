"use client";

import { useEffect, useRef } from "react";
import type { RoleMode } from "@/data/portfolio";

type DepthLayer = "background" | "midground" | "foreground";

interface Particle {
  xNorm: number;
  yNorm: number;
  vx: number;
  vy: number;
  radius: number;
  glowRadius: number;
  baseOpacity: number;
  layer: DepthLayer;
  kind: "accent" | "secondary" | "white" | "grey";
  twinkle: boolean;
  twinklePhase: number;
  twinkleSpeed: number;
}

const YELLOW_RGB = [255, 229, 0] as const; // #FFE500
const BLUE_RGB = [64, 89, 232] as const; // #4059E8
const LIGHT_BLUE_RGB = [129, 149, 255] as const; // #8195FF

function createParticles(count: number): Particle[] {
  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    const layerRoll = Math.random();
    const layer: DepthLayer =
      layerRoll < 0.45 ? "background" : layerRoll < 0.85 ? "midground" : "foreground";

    const kindRoll = Math.random();
    const kind: Particle["kind"] =
      kindRoll < 0.62
        ? "accent"
        : kindRoll < 0.78
          ? "secondary"
          : kindRoll < 0.91
            ? "white"
            : "grey";

    const angle = Math.random() * Math.PI * 2;

    let radius: number;
    let glowRadius: number;
    let baseOpacity: number;
    let speed: number;

    if (layer === "background") {
      radius = 0.55 + Math.random() * 0.35;
      glowRadius = 0;
      baseOpacity = 0.28 + Math.random() * 0.14;
      speed = 0.04 + Math.random() * 0.045;
    } else if (layer === "midground") {
      radius = 0.9 + Math.random() * 0.5;
      glowRadius = 3.5 + Math.random() * 2.0;
      baseOpacity = 0.44 + Math.random() * 0.2;
      speed = 0.08 + Math.random() * 0.065;
    } else {
      radius = 1.45 + Math.random() * 0.5;
      glowRadius = 6.5 + Math.random() * 4;
      baseOpacity = 0.62 + Math.random() * 0.18;
      speed = 0.14 + Math.random() * 0.1;
    }

    particles.push({
      xNorm: Math.random(),
      yNorm: Math.random(),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius,
      glowRadius,
      baseOpacity,
      layer,
      kind,
      twinkle: Math.random() < 0.28,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.0008 + Math.random() * 0.0014,
    });
  }
  return particles;
}

/**
 * Scroll-aware and role-aware ambient dust particles:
 * - In the top Hero zone: blends Electric Blue + Yellow particles.
 * - While scrolling through Work/Capabilities: shifts smoothly toward the active role
 *   (Yellow #FFE500 in Video Editor mode, Electric/Light Blue #4059E8/#8195FF in SMM mode).
 * - Preserves particle positions and motion seamlessly across role & scroll transitions.
 */
export function AmbientParticles({ role }: { role: RoleMode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[] | null>(null);

  const roleTargetRef = useRef<number>(role === "smm" ? 1 : 0);
  const currentMixRef = useRef<number>(role === "smm" ? 1 : 0);

  useEffect(() => {
    roleTargetRef.current = role === "smm" ? 1 : 0;
  }, [role]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const initSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 768 ? 34 : 80;
      if (!particlesRef.current) {
        particlesRef.current = createParticles(targetCount);
      } else if (particlesRef.current.length !== targetCount) {
        if (particlesRef.current.length > targetCount) {
          particlesRef.current = particlesRef.current.slice(0, targetCount);
        } else {
          const extra = createParticles(targetCount - particlesRef.current.length);
          particlesRef.current = [...particlesRef.current, ...extra];
        }
      }
    };

    initSize();

    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number, stepMotion: boolean) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      // Subtle scroll-zone influence: Hero top blends ~30% Electric Blue into Yellow mode
      const heroBlend = Math.max(0, 1 - window.scrollY / 420) * 0.28;
      const target =
        roleTargetRef.current === 1
          ? 1
          : Math.min(1, heroBlend);

      if (reduceMotion) {
        currentMixRef.current = target;
      } else {
        const diff = target - currentMixRef.current;
        if (Math.abs(diff) > 0.002) {
          currentMixRef.current += diff * Math.min(1, dt * 0.0065);
        } else {
          currentMixRef.current = target;
        }
      }

      const mix = currentMixRef.current;
      // Primary accent interpolates Yellow (#FFE500) -> Readable Electric/Light Blue (#6B80FF)
      const primaryTarget = [
        Math.round(BLUE_RGB[0] * 0.35 + LIGHT_BLUE_RGB[0] * 0.65),
        Math.round(BLUE_RGB[1] * 0.35 + LIGHT_BLUE_RGB[1] * 0.65),
        Math.round(BLUE_RGB[2] * 0.35 + LIGHT_BLUE_RGB[2] * 0.65),
      ];
      const ar = Math.round(YELLOW_RGB[0] + (primaryTarget[0] - YELLOW_RGB[0]) * mix);
      const ag = Math.round(YELLOW_RGB[1] + (primaryTarget[1] - YELLOW_RGB[1]) * mix);
      const ab = Math.round(YELLOW_RGB[2] + (primaryTarget[2] - YELLOW_RGB[2]) * mix);

      // Secondary particle color complements the primary (Electric Blue in Hero/Editor, subtle Yellow/Light Blue in SMM)
      const sr = Math.round(LIGHT_BLUE_RGB[0] + (BLUE_RGB[0] - LIGHT_BLUE_RGB[0]) * mix);
      const sg = Math.round(LIGHT_BLUE_RGB[1] + (BLUE_RGB[1] - LIGHT_BLUE_RGB[1]) * mix);
      const sb = Math.round(LIGHT_BLUE_RGB[2] + (BLUE_RGB[2] - LIGHT_BLUE_RGB[2]) * mix);

      ctx.clearRect(0, 0, width, height);

      const particles = particlesRef.current ?? [];
      const frameScale = dt / 16.667;
      const isMobile = width < 768;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (stepMotion) {
          p.xNorm += (p.vx * frameScale) / Math.max(width, 1);
          p.yNorm += (p.vy * frameScale) / Math.max(height, 1);

          if (p.xNorm < -0.02) p.xNorm = 1.02;
          else if (p.xNorm > 1.02) p.xNorm = -0.02;
          if (p.yNorm < -0.02) p.yNorm = 1.02;
          else if (p.yNorm > 1.02) p.yNorm = -0.02;
        }

        let opacity = p.baseOpacity;
        if (p.twinkle && !reduceMotion) {
          const wave = 0.68 + 0.32 * Math.sin(now * p.twinkleSpeed + p.twinklePhase);
          opacity = Math.max(0.26, Math.min(0.84, p.baseOpacity * wave));
        }

        const px = p.xNorm * width;
        const py = p.yNorm * height;

        const isColoured = p.kind === "accent" || p.kind === "secondary";
        const r = p.kind === "accent" ? ar : sr;
        const g = p.kind === "accent" ? ag : sg;
        const b = p.kind === "accent" ? ab : sb;

        const shouldDrawGlow =
          isColoured &&
          p.glowRadius > 0 &&
          (!isMobile || p.layer === "foreground");

        if (shouldDrawGlow) {
          const totalGlowR = p.radius + p.glowRadius;
          const glowAlpha = p.layer === "foreground" ? opacity * 0.42 : opacity * 0.28;
          const grad = ctx.createRadialGradient(px, py, p.radius * 0.4, px, py, totalGlowR);
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${glowAlpha.toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${(glowAlpha * 0.36).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, totalGlowR, 0, Math.PI * 2);
          ctx.fill();
        }

        if (isColoured) {
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${opacity.toFixed(3)})`;
        } else if (p.kind === "white") {
          ctx.fillStyle = `rgba(245, 245, 245, ${(opacity * 0.85).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(161, 161, 170, ${(opacity * 0.78).toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const startLoop = () => {
      cancelAnimationFrame(rafId);
      if (reduceMotion) {
        drawFrame(performance.now(), false);
        return;
      }
      lastTime = performance.now();
      const loop = (now: number) => {
        if (document.hidden) return;
        drawFrame(now, true);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        startLoop();
      }
    };

    const handleResize = () => {
      initSize();
      if (reduceMotion) {
        drawFrame(performance.now(), false);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      startLoop();
    };

    startLoop();
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("resize", handleResize);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0px, transparent 68px, black 110px)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0px, transparent 68px, black 110px)",
      }}
    />
  );
}
