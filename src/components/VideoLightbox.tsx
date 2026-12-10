"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Maximize2, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import type { VideoProject } from "@/data/portfolio";
import { getYouTubeEmbedUrl } from "@/lib/youtube";

interface VideoLightboxProps {
  project: VideoProject | null;
  onClose: () => void;
}

function getEmbedUrl(url: string, origin?: string): string | null {
  const ytEmbed = getYouTubeEmbedUrl(url, origin);
  if (ytEmbed) return ytEmbed;

  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
  }
  return null;
}

function parseDurationSeconds(duration?: string): number {
  if (!duration) return 30;
  const parts = duration.split(":").map(Number);
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return Math.max(parts[0] * 60 + parts[1], 10);
  }
  return 30;
}

function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function VideoLightbox({ project, onClose }: VideoLightboxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const [embedFailed, setEmbedFailed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const origin = typeof window !== "undefined" ? window.location.origin : undefined;
  const embedUrl = project?.videoUrl ? getEmbedUrl(project.videoUrl, origin) : null;
  const hasNativeVideo = Boolean(project?.videoUrl && !embedUrl);

  // Lock body scroll & Escape listener
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    setIsPlaying(true);
    setCurrentTime(0);
    setDuration(parseDurationSeconds(project.duration));
    setEmbedFailed(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === " " && !embedUrl) {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, embedUrl, onClose]);

  // Listen for YouTube player error events so fallback only renders on real playback failure
  useEffect(() => {
    if (!project || !embedUrl) return;
    const onMessage = (event: MessageEvent) => {
      if (
        !event.origin.includes("youtube.com") &&
        !event.origin.includes("youtube-nocookie.com")
      ) {
        return;
      }
      try {
        const payload =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (payload?.event === "onError") {
          setEmbedFailed(true);
        }
      } catch {
        // Ignore non-JSON postMessage frames
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [project, embedUrl]);

  // Sync play/pause on native HTML5 <video>
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !hasNativeVideo) return;
    if (isPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isPlaying, hasNativeVideo]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !hasNativeVideo) return;
    vid.muted = isMuted;
  }, [isMuted, hasNativeVideo]);

  // Interactive 60fps canvas reel preview when slot is still a placeholder
  useEffect(() => {
    if (!project || hasNativeVideo || embedUrl) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();

    const draw = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (isPlaying) {
        setCurrentTime((prev) => {
          const next = prev + dt;
          return next >= duration ? 0 : next;
        });
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, h);

      // Subtle animated editorial grid & timecode motion bars
      ctx.strokeStyle = "rgba(240, 237, 249, 0.05)";
      ctx.lineWidth = 1;
      for (let gx = 40; gx < w; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 40; gy < h; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Accent kinetic bar reacting to playback time
      const t = now * 0.0015;
      const barWidth = w * 0.52;
      const barX = (w - barWidth) / 2;
      const centerY = h * 0.5;

      ctx.strokeStyle = "#3D3A46";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(24, 24, w - 48, h - 48);

      // Animated waveform bars
      const bars = 24;
      const gap = barWidth / bars;
      ctx.fillStyle = "#D4FA52";
      for (let i = 0; i < bars; i++) {
        const amp = isPlaying
          ? 0.25 + 0.75 * Math.abs(Math.sin(t * 2.2 + i * 0.45))
          : 0.2;
        const barH = amp * 48;
        ctx.fillRect(barX + i * gap + 2, centerY - barH / 2, Math.max(gap - 5, 3), barH);
      }

      ctx.fillStyle = "#F0EDF9";
      ctx.font = "600 18px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(project.title, w / 2, centerY - 64);

      ctx.fillStyle = "#A19DAA";
      ctx.font = "500 12px Inter, sans-serif";
      ctx.fillText(
        `${project.category.toUpperCase()}  •  ${project.aspectRatio} PREVIEW SLOT`,
        w / 2,
        centerY + 68
      );

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [project, hasNativeVideo, embedUrl, isPlaying, duration]);

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(e.target.value);
    setCurrentTime(next);
    if (videoRef.current && hasNativeVideo) {
      videoRef.current.currentTime = next;
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-3 backdrop-blur-md sm:p-8"
          onClick={onClose}
        >
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative flex flex-col items-center ${
              project.aspectRatio === "9:16"
                ? "lightbox-frame--vertical"
                : "lightbox-frame--horizontal"
            }`}
          >
            {/* Floating accessible close control outside video frame */}
            <div className="mb-2.5 flex w-full justify-end">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#26252E] bg-[#121216]/95 text-[#F0EDF9] shadow-lg transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="w-full overflow-hidden rounded-2xl border border-[#26252E] bg-black shadow-2xl">
              {/* Playback Stage */}
              <div
                className={`relative w-full overflow-hidden bg-black ${
                  project.aspectRatio === "9:16" ? "aspect-[9/16]" : "aspect-video"
                }`}
              >
                {embedUrl ? (
                  <iframe
                    ref={iframeRef}
                    key={project.id}
                    src={embedUrl}
                    title={project.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    onError={() => setEmbedFailed(true)}
                    onLoad={() => {
                      iframeRef.current?.contentWindow?.postMessage(
                        JSON.stringify({ event: "listening" }),
                        "*"
                      );
                    }}
                    className="absolute inset-0 block h-full w-full border-0"
                  />
                ) : hasNativeVideo ? (
                  <video
                    ref={videoRef}
                    src={project.videoUrl}
                    playsInline
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                    onLoadedMetadata={(e) =>
                      setDuration(e.currentTarget.duration || duration)
                    }
                    onEnded={() => setIsPlaying(false)}
                    onClick={() => setIsPlaying((p) => !p)}
                    className="absolute inset-0 h-full w-full cursor-pointer object-contain"
                  />
                ) : (
                  <canvas
                    ref={canvasRef}
                    width={project.aspectRatio === "9:16" ? 540 : 960}
                    height={project.aspectRatio === "9:16" ? 960 : 540}
                    onClick={() => setIsPlaying((p) => !p)}
                    className="absolute inset-0 h-full w-full cursor-pointer object-contain"
                  />
                )}
              </div>

              {/* Fallback link shown only when playback fails or is restricted */}
              {embedUrl && embedFailed && project.videoUrl && (
                <div className="flex items-center justify-between gap-3 border-t border-[#26252E] bg-[#0A0A0D] px-4 py-2.5 text-[11px] text-[#A19DAA] sm:px-5">
                  <span>Playback restricted on this device?</span>
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-medium text-[#F0EDF9] transition-colors hover:text-[var(--accent-readable)]"
                  >
                    <span>Open video</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              )}

              {/* Playback Controls (for native video & preview canvas) */}
              {!embedUrl && (
                <div className="flex flex-col gap-2.5 border-t border-[#26252E] bg-[#0A0A0D] px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#1C1B22] transition-opacity hover:opacity-90"
                      style={{ backgroundColor: "var(--accent)" }}
                    >
                      {isPlaying ? (
                        <Pause className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                      )}
                    </button>

                    <span className="w-11 text-xs tabular-nums text-[#A19DAA]">
                      {formatTime(currentTime)}
                    </span>

                    <input
                      type="range"
                      min={0}
                      max={duration}
                      step={0.1}
                      value={currentTime}
                      onChange={handleSeek}
                      aria-label="Seek video timeline"
                      className="h-1 flex-1 cursor-pointer accent-[var(--accent)]"
                    />

                    <span className="w-11 text-right text-xs tabular-nums text-[#A19DAA]">
                      {formatTime(duration)}
                    </span>

                    {hasNativeVideo && (
                      <button
                        type="button"
                        onClick={() => setIsMuted((m) => !m)}
                        aria-label={isMuted ? "Unmute video" : "Mute video"}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#3D3A46] text-[#F0EDF9] transition-colors hover:border-[var(--accent)]"
                      >
                        {isMuted ? (
                          <VolumeX className="h-3.5 w-3.5" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      aria-label="Toggle fullscreen"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#3D3A46] text-[#F0EDF9] transition-colors hover:border-[var(--accent)]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {!hasNativeVideo && (
                    <p className="text-[11px] text-[#A19DAA]">
                      Placeholder slot — add your MP4 or YouTube/Vimeo URL in{" "}
                      <code className="text-[#F0EDF9]">src/data/portfolio.ts</code>.
                    </p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
