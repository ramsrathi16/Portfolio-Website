"use client";

import { useEffect, useState } from "react";
import type { RoleMode } from "@/data/portfolio";
import { AmbientParticles } from "./AmbientParticles";

/**
 * Cinematic ambient background lighting + architectural grids:
 * - Hero: Electric Blue (#4059E8) atmospheric lighting + selective warm Yellow (#FFE500) whisper.
 * - Mid-page Work/Services: Smoothly adapts between Yellow (Video Editor) and Electric Blue (SMM)
 *   as the user scrolls or switches professional roles.
 * - Contact/Footer: Dual-tone studio glow fading naturally into #0B0B0D.
 * - Retains neutral architectural corner grids kept out of central text areas.
 */
export function BackgroundAtmosphere({ role }: { role: RoleMode }) {
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const max = Math.max(
          document.documentElement.scrollHeight - window.innerHeight,
          1
        );
        setScrollRatio(Math.min(1, Math.max(0, window.scrollY / max)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Gradual scroll-driven lighting transition between Hero blue/yellow and active section accent
  const midGlowOpacity = role === "editor" ? 0.35 + scrollRatio * 0.25 : 0.45 + scrollRatio * 0.25;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <AmbientParticles role={role} />

      {/* Hero Corner Architectural Grids (top-right & bottom-left smooth radial fades) */}
      <div className="absolute inset-x-0 top-0 h-[720px] sm:h-[820px]">
        <div
          className="architectural-grid absolute inset-0"
          style={{
            maskImage:
              "radial-gradient(ellipse 58% 64% at 88% 12%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 40%, rgba(0,0,0,0.2) 68%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 58% 64% at 88% 12%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 40%, rgba(0,0,0,0.2) 68%, transparent 90%)",
          }}
        />
        <div
          className="architectural-grid absolute inset-0"
          style={{
            maskImage:
              "radial-gradient(ellipse 54% 58% at 10% 80%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0.18) 66%, transparent 88%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 54% 58% at 10% 80%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0.18) 66%, transparent 88%)",
          }}
        />
      </div>

      {/* Hero Cinematic Ambient Lighting: Deep Electric Blue atmospheric wash + subtle Yellow focal warmth */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[720px]"
        style={{
          background:
            "radial-gradient(ellipse 68% 46% at 50% 8%, rgba(64, 89, 232, 0.20) 0%, rgba(64, 89, 232, 0.06) 44%, transparent 74%), radial-gradient(ellipse 36% 24% at 62% 24%, rgba(255, 229, 0, 0.07) 0%, transparent 70%)",
        }}
      />

      {/* Mid-Page Section Ambient Lighting (smoothly follows scroll & active role) */}
      <div
        className="accent-transition pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            role === "editor"
              ? "radial-gradient(ellipse 58% 44% at 50% 52%, rgba(255, 229, 0, 0.075) 0%, transparent 72%)"
              : "radial-gradient(ellipse 58% 44% at 50% 52%, rgba(64, 89, 232, 0.13) 0%, transparent 72%)",
          opacity: midGlowOpacity,
        }}
      />

      {/* Contact & Footer Subtle Corner Grids + Dual-Tone Studio Glow */}
      <div className="absolute inset-x-0 bottom-0 h-[640px] sm:h-[720px]">
        <div
          className="architectural-grid absolute inset-0"
          style={{
            maskImage:
              "radial-gradient(ellipse 52% 58% at 10% 30%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 86%), radial-gradient(ellipse 50% 56% at 90% 74%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 86%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 52% 58% at 10% 30%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 86%), radial-gradient(ellipse 50% 56% at 90% 74%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 86%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 46% 36% at 38% 78%, rgba(64, 89, 232, 0.12) 0%, transparent 72%), radial-gradient(ellipse 42% 34% at 64% 82%, rgba(255, 229, 0, 0.06) 0%, transparent 72%)",
          }}
        />
      </div>

      {/* Optical diffusion veil separating particles from foreground typography */}
      <div className="pointer-events-none fixed inset-0 z-[1] bg-[#0B0B0D]/15 backdrop-blur-[1.5px]" />
    </div>
  );
}
