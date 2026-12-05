"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import type { VideoProject } from "@/data/portfolio";

interface VideoCardProps {
  project: VideoProject;
  index: number;
  onSelect: (project: VideoProject) => void;
}

export function VideoCard({ project, index, onSelect }: VideoCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const previewSrc = project.previewVideoUrl || (
    project.videoUrl && /\.(mp4|webm|mov)$/i.test(project.videoUrl)
      ? project.videoUrl
      : undefined
  );

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !previewSrc) return;

    if (isHovered && isInView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isHovered, isInView, previewSrc]);

  const isVertical = project.aspectRatio === "9:16";

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(project)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.38,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      aria-label={`Play ${project.title} (${project.category}, ${project.aspectRatio})`}
      className="group relative flex w-full cursor-pointer flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
    >
      {/* Media Container — dimensional surface with illuminated border on hover */}
      <div
        className={`surface-3d surface-3d-interactive relative w-full overflow-hidden rounded-xl ${
          isVertical ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        {/* Subtle illuminated gradient border edge on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            padding: "1px",
            background:
              "linear-gradient(180deg, var(--accent-border) 0%, rgba(255,255,255,0.06) 100%)",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
        {project.thumbnailUrl ? (
          <img
            src={project.thumbnailUrl}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          /* Editorial Placeholder Frame — replaced automatically once thumbnailUrl is set */
          <div className="editorial-placeholder-grid relative flex h-full w-full flex-col justify-between bg-[#0A0A0D] p-4 sm:p-5">
            <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-[#A19DAA]">
              <span>{project.aspectRatio}</span>
              <span className="rounded border border-[#26252E] bg-black/80 px-2 py-0.5 tabular-nums text-[#F0EDF9]">
                {project.duration}
              </span>
            </div>

            {/* Subtle editorial frame crosshairs */}
            <div className="pointer-events-none relative mx-auto my-auto flex flex-col items-center gap-2 text-center">
              <div className="h-6 w-px bg-[#26252E] transition-colors duration-300 group-hover:bg-[var(--accent)]" />
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#A19DAA]/80">
                {project.isPlaceholder ? "Video Slot" : project.category}
              </span>
              <div className="h-6 w-px bg-[#26252E] transition-colors duration-300 group-hover:bg-[var(--accent)]" />
            </div>

            {/* Simulated timeline hover bar for placeholder preview */}
            <div className="space-y-1.5">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#26252E]">
                <div
                  className="accent-transition h-full origin-left transition-transform duration-700 ease-out"
                  style={{
                    backgroundColor: "var(--accent)",
                    transform: isHovered ? "scaleX(0.78)" : "scaleX(0.18)",
                  }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] text-[#A19DAA]">
                <span>00:00</span>
                <span className="tabular-nums">{project.duration}</span>
              </div>
            </div>
          </div>
        )}

        {/* Muted hover preview video (plays only when hovered & in viewport) */}
        {previewSrc && (
          <video
            ref={videoRef}
            src={previewSrc}
            muted
            loop
            playsInline
            preload="metadata"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Top-right duration badge on real thumbnails */}
        {project.thumbnailUrl && (
          <span className="absolute top-3 right-3 rounded-full bg-[#1C1B22]/80 px-2.5 py-1 text-[11px] font-medium tabular-nums text-[#F0EDF9] backdrop-blur-sm">
            {project.duration}
          </span>
        )}

        {/* Centered Play Indicator */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            className="accent-transition flex h-12 w-12 items-center justify-center rounded-full border border-[#F5F5F5]/25 bg-[#0B0B0D]/80 text-[#F5F5F5] backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]"
          >
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </div>
        </div>
      </div>

      {/* Minimal Caption Below Card — sits directly on dark background without a nested card */}
      <div className="mt-3 flex items-baseline justify-between gap-3 px-0.5">
        <div className="min-w-0">
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A1A1AA]">
            {project.category}
          </span>
          <h3 className="mt-0.5 truncate text-base font-semibold tracking-tight text-[#F5F5F5] transition-colors duration-300 group-hover:text-[var(--accent-readable)]">
            {project.title}
          </h3>
          {project.client && (
            <p className="mt-0.5 truncate text-xs text-[#A1A1AA]">{project.client}</p>
          )}
        </div>
        <span className="shrink-0 text-xs tabular-nums text-[#A1A1AA]">
          {project.aspectRatio}
        </span>
      </div>
    </motion.button>
  );
}
