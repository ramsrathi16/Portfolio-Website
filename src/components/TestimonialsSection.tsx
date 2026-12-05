"use client";

import { TESTIMONIALS } from "@/data/portfolio";

export function TestimonialsSection() {
  if (TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      aria-label="Client testimonials"
      className="scroll-mt-20 py-20 sm:py-28"
    >
      {/* Container-width hairline divider */}
      <div className="mx-auto w-[90%] max-w-[1280px] border-t border-[#26252E] pt-20 sm:pt-28">
        <div className="text-center">
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A19DAA]">
            Client Feedback
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F0EDF9] sm:text-5xl">
            Trusted{" "}
            <span className="font-serif text-[1.08em] font-normal italic">words</span>
            <span className="accent-transition" style={{ color: "var(--accent)" }}>
              .
            </span>
          </h2>
        </div>
      </div>

      {/* Continuous Right-to-Left Marquee */}
      <div
        className="marquee-wrapper relative mt-12 overflow-hidden sm:mt-14"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="animate-marquee-rtl flex w-max gap-5 px-5 will-change-transform motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className={`flex shrink-0 gap-5 ${
                dupIndex === 1 ? "motion-reduce:hidden" : ""
              }`}
            >
              {TESTIMONIALS.map((item) => (
                <article
                  key={`${dupIndex}-${item.id}`}
                  className="surface-3d surface-3d-interactive flex w-[290px] shrink-0 flex-col justify-between rounded-2xl p-6 sm:w-[360px] sm:p-7"
                >
                  <p className="font-serif text-lg leading-relaxed italic text-[#F0EDF9] sm:text-xl">
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#26252E] pt-4">
                    {item.avatarUrl && (
                      <img
                        src={item.avatarUrl}
                        alt={item.name}
                        loading="lazy"
                        className="h-9 w-9 rounded-full border border-[#26252E] object-cover"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[#F0EDF9]">
                        {item.name}
                      </div>
                      <div className="truncate text-xs text-[#A19DAA]">
                        {item.roleOrBrand}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
