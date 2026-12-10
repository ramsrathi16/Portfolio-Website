"use client";

import type { CSSProperties } from "react";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  VIDEO_CATEGORIES,
  VIDEO_PROJECTS,
  type VideoCategory,
  type VideoProject,
} from "@/data/portfolio";
import { VideoCard } from "./VideoCard";
import { VideoLightbox } from "./VideoLightbox";

function pairIntoRows(projects: VideoProject[]): VideoProject[][] {
  const rows: VideoProject[][] = [];
  for (let i = 0; i < projects.length; i += 2) {
    rows.push(projects.slice(i, i + 2));
  }
  return rows;
}

export function VideoPortfolio() {
  const [activeCategory, setActiveCategory] = useState<VideoCategory>("All");
  const [selectedProject, setSelectedProject] = useState<VideoProject | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return VIDEO_PROJECTS;
    return VIDEO_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const shortFormProjects = useMemo(
    () => filtered.filter((p) => p.category === "Short-form"),
    [filtered]
  );
  const longFormRows = useMemo(
    () => pairIntoRows(filtered.filter((p) => p.category === "Long-form")),
    [filtered]
  );

  return (
    <div>
      {/* Centered Editorial Heading & Brightened Filter Chips directly on black */}
      <div className="flex flex-col items-center pb-6 text-center sm:pb-8">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#F0EDF9] sm:text-5xl">
          Selected{" "}
          <span className="font-serif text-[1.08em] font-normal italic">work</span>
          <span className="accent-transition" style={{ color: "var(--accent)" }}>
            .
          </span>
        </h2>
        <p className="mt-2 text-sm text-[#C8C4D4] sm:text-base">
          Good stories deserve great edits.
        </p>

        {/* Category Filter Strip */}
        <div
          role="group"
          aria-label="Filter video projects by category"
          className="mt-5 flex flex-wrap justify-center gap-2"
        >
          {VIDEO_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-300 ${
                  active
                    ? ""
                    : "border border-white/[0.14] bg-transparent text-[#D4D4D8] hover:border-white/[0.35] hover:text-[#F5F5F5]"
                }`}
                style={active ? { color: "var(--accent-ink)" } : undefined}
              >
                {active && (
                  <motion.span
                    layoutId="video-category-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="accent-transition absolute inset-0 rounded-full"
                    style={{
                      background:
                        "linear-gradient(180deg, var(--accent-cta-top) 0%, var(--accent-cta-bottom) 100%)",
                      boxShadow:
                        "inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 6px 16px -4px var(--accent-glow)",
                    }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mixed Editorial Gallery: 9:16 Grid + Balanced Aspect-Ratio Long-form Rows */}
      <motion.div
        key={activeCategory}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 space-y-4 sm:mt-6 sm:space-y-6"
      >
        {shortFormProjects.length > 0 && (
          <div data-cta-avoid="true" className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {shortFormProjects.map((project, idx) => (
              <VideoCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        )}

        {longFormRows.length > 0 && (
          <div data-cta-avoid="true" className="space-y-4 sm:space-y-6">
            {longFormRows.map((row, rowIdx) => (
              <div
                key={row.map((item) => item.id).join("-")}
                className="flex flex-col gap-4 sm:flex-row sm:items-stretch sm:gap-6"
              >
                {row.map((project, colIdx) => {
                  const ratio = project.aspectRatio === "9:16" ? 9 / 16 : 16 / 9;
                  return (
                    <div
                      key={project.id}
                      className="w-full min-w-0 sm:w-auto sm:[flex:var(--card-ratio)_1_0%]"
                      style={{ "--card-ratio": ratio } as CSSProperties}
                    >
                      <VideoCard
                        project={project}
                        index={shortFormProjects.length + rowIdx * 2 + colIdx}
                        onSelect={setSelectedProject}
                      />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </motion.div>

      <VideoLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
