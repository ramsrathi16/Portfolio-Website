"use client";

import { motion } from "framer-motion";
import { SERVICES_BY_ROLE, type RoleMode } from "@/data/portfolio";

interface ServicesSectionProps {
  role: RoleMode;
}

const SERVICE_TAGS: Record<string, { label: string; highlight?: boolean }> = {
  "Short-form editing": { label: "Most requested", highlight: true },
  "High-retention content": { label: "Retention-first" },
  "Content strategy": { label: "10M+ proven", highlight: true },
  "Brand growth": { label: "Organic scale" },
};

export function ServicesSection({ role }: ServicesSectionProps) {
  const items = SERVICES_BY_ROLE[role];

  return (
    <section className="mx-auto w-[90%] max-w-[1280px] border-t border-white/[0.08] py-20 sm:py-28">
      <div className="mb-10 flex flex-col items-center text-center sm:mb-12">
        <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A1A1AA]">
          Capabilities • 01 — 0{items.length}
        </span>
        <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl">
          {role === "editor" ? "Post-production " : "Strategy & "}
          <span className="font-serif text-[1.08em] font-normal italic">
            {role === "editor" ? "services" : "growth"}
          </span>
          <span className="accent-transition" style={{ color: "var(--accent-readable)" }}>
            .
          </span>
        </h2>
      </div>

      <div data-cta-avoid="true" className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {items.map((service, idx) => {
          const badge = SERVICE_TAGS[service.title];
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="surface-3d surface-3d-interactive group relative flex flex-col justify-between gap-3 rounded-2xl p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3.5">
                  <span className="accent-transition text-xs font-medium tabular-nums text-[#A1A1AA] group-hover:text-[var(--accent-readable)]">
                    {service.number}
                  </span>
                  <h3 className="text-lg font-medium tracking-tight text-[#F5F5F5] transition-transform duration-300 group-hover:translate-x-0.5 sm:text-xl">
                    {service.title}
                  </h3>
                </div>
                {badge && (
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-medium tracking-wide ${
                      badge.highlight
                        ? "accent-transition border-[var(--accent-border)] text-[var(--accent-readable)]"
                        : "border-white/[0.1] text-[#A1A1AA]"
                    }`}
                  >
                    <span
                      className="accent-transition h-1 w-1 rounded-full"
                      style={{
                        backgroundColor: badge.highlight
                          ? "var(--accent-readable)"
                          : "#A1A1AA",
                      }}
                    />
                    {badge.label}
                  </span>
                )}
              </div>

              <p className="text-sm leading-relaxed text-[#A1A1AA]">
                {service.focus}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
