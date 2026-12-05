"use client";

import { motion } from "framer-motion";
import { Image as ImageIcon } from "lucide-react";
import { CASE_STUDIES, type CaseStudy } from "@/data/portfolio";
import { AnimatedCounter } from "./AnimatedCounter";

function CaseStudyBlock({ study }: { study: CaseStudy }) {
  return (
    <article className="space-y-14 sm:space-y-16">
      {/* Centered Case Study Title — directly on pure black */}
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A19DAA]">
          Featured Case Study • {study.platform} • {study.timeframe}
        </span>
        <h3 className="text-3xl font-semibold tracking-[-0.03em] text-[#F0EDF9] sm:text-5xl">
          {study.brandName}{" "}
          <span className="font-serif font-normal italic text-[#B8B4C2]">
            {study.handle}
          </span>
        </h3>
      </div>

      {/* Open Stats Row with Thin Vertical Dividers (No container box) */}
      <div
        id="kaiio-metrics"
        data-cta-avoid="true"
        className="grid grid-cols-2 gap-y-8 text-center lg:grid-cols-4 lg:divide-x lg:divide-white/[0.08]"
      >
        {study.metrics.map((metric, idx) => (
          <motion.div
            key={metric.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-1.5 px-4 lg:px-6"
          >
            <div
              className="accent-transition text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[3.75rem]"
              style={{ color: "var(--accent-readable)" }}
            >
              <AnimatedCounter
                valueDisplay={metric.valueDisplay}
                countTo={metric.countTo}
                prefix={metric.prefix}
                suffix={metric.suffix}
              />
            </div>
            <div className="text-sm font-medium text-[#F5F5F5]">{metric.label}</div>
            <p className="text-xs leading-relaxed text-[#A1A1AA]">{metric.detail}</p>
          </motion.div>
        ))}
      </div>

      {/* Three Equal-Width Open Editorial Columns (No borders) */}
      <div className="grid grid-cols-1 gap-10 pt-2 md:grid-cols-3 lg:gap-14">
        <div className="flex flex-col space-y-4">
          <h4
            className="accent-transition text-[11px] font-medium uppercase tracking-[0.2em]"
            style={{ color: "var(--accent-readable)" }}
          >
            Brand Introduction
          </h4>
          <p className="text-sm leading-relaxed text-[#F5F5F5] sm:text-base">
            {study.intro}
          </p>
          <p className="text-sm leading-relaxed text-[#A1A1AA]">{study.objective}</p>
          <p className="pt-1 text-sm leading-relaxed text-[#D4D4D8]">
            {study.resultsSummary}
          </p>
        </div>

        <div className="flex flex-col space-y-4">
          <h4
            className="accent-transition text-[11px] font-medium uppercase tracking-[0.2em]"
            style={{ color: "var(--accent-readable)" }}
          >
            Content Strategy
          </h4>
          <ul className="space-y-3.5 text-sm leading-relaxed text-[#F5F5F5]">
            {study.strategy.map((item, idx) => (
              <li key={idx} className="flex gap-3">
                <span
                  className="accent-transition mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: "var(--accent-readable)" }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col space-y-4">
          <h4
            className="accent-transition text-[11px] font-medium uppercase tracking-[0.2em]"
            style={{ color: "var(--accent-readable)" }}
          >
            Execution &amp; Operations
          </h4>
          <ul className="space-y-3.5 text-sm leading-relaxed text-[#F5F5F5]">
            {study.execution.map((item, idx) => (
              <li key={idx} className="flex gap-3">
                <span
                  className="accent-transition mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: "var(--accent-readable)" }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Analytics Screenshots & Social Creatives Media Slots (dimensional surfaces) */}
      <div data-cta-avoid="true" className="grid grid-cols-1 gap-8 pt-2 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A1A1AA]">
              Analytics Screenshots
            </h4>
            <span className="text-[11px] text-[#A1A1AA]">Verified screenshot slots</span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {study.analyticsScreenshots.map((slot) => (
              <div
                key={slot.id}
                className="surface-3d surface-3d-interactive overflow-hidden rounded-xl"
              >
                {slot.imageUrl ? (
                  <img
                    src={slot.imageUrl}
                    alt={slot.label}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="editorial-placeholder-grid flex aspect-[4/3] flex-col items-center justify-center p-5 text-center">
                    <ImageIcon className="mb-2.5 h-5 w-5 text-[#A19DAA]" />
                    <p className="text-xs font-medium text-[#F0EDF9]">{slot.label}</p>
                    <p className="mt-1 text-[11px] text-[#A19DAA]">{slot.format}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A19DAA]">
              Social Creatives
            </h4>
            <span className="text-[11px] text-[#A19DAA]">Editable media slots</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {study.creatives.map((slot) => (
              <div
                key={slot.id}
                className="surface-3d surface-3d-interactive overflow-hidden rounded-xl"
              >
                {slot.imageUrl ? (
                  <img
                    src={slot.imageUrl}
                    alt={slot.label}
                    loading="lazy"
                    className="aspect-[9/16] w-full object-cover"
                  />
                ) : (
                  <div className="editorial-placeholder-grid flex aspect-[9/16] flex-col items-center justify-center p-3 text-center">
                    <ImageIcon className="mb-2 h-4 w-4 text-[#A19DAA]" />
                    <p className="text-[11px] font-medium leading-snug text-[#F0EDF9]">
                      {slot.label}
                    </p>
                    <p className="mt-1 text-[10px] text-[#A19DAA]">{slot.format}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function SocialPortfolio() {
  return (
    <div>
      {/* Centered Editorial Section Heading — sits directly on black */}
      <div className="pb-12 text-center sm:pb-14">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#F0EDF9] sm:text-5xl">
          Beyond the{" "}
          <span className="font-serif text-[1.08em] font-normal italic">views</span>
          <span className="accent-transition" style={{ color: "var(--accent)" }}>
            .
          </span>
        </h2>
        <p className="mt-2 text-sm text-[#C8C4D4] sm:text-base">
          Content backed by strategy.
        </p>
      </div>

      {/* Case Studies Stack */}
      <div className="space-y-16">
        {CASE_STUDIES.map((study) => (
          <CaseStudyBlock key={study.id} study={study} />
        ))}
      </div>
    </div>
  );
}
