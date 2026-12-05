import { Wordmark } from "./BrandMarks";
import { FooterMotionBar } from "./FooterMotionBar";
import { SITE_META } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative z-10 mx-auto w-[90%] max-w-[1280px] border-t border-white/[0.08] pt-10 pb-20 sm:py-12">
      {/* Interactive Motion-Designer Keyframe Bar */}
      <FooterMotionBar />

      <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-end sm:text-left">
        {/* Left: Original tejasrathi. wordmark with subtle ambient backlight */}
        <div className="relative w-[210px] sm:w-[250px]">
          <div
            aria-hidden="true"
            className="accent-transition pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-full blur-2xl"
            style={{ backgroundColor: "var(--accent-tint)", opacity: 0.75 }}
          />
          <Wordmark className="relative w-full" />
        </div>

        {/* Right: Nav links + copyright aligned to container edge */}
        <div className="flex flex-col items-center gap-2.5 sm:items-end">
          <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-[0.16em] text-[#B8B4C2] sm:justify-end">
            <a href="#home" className="transition-colors hover:text-[#F0EDF9]">
              Home
            </a>
            <a href="#work" className="transition-colors hover:text-[#F0EDF9]">
              Work
            </a>
            <a href="#about" className="transition-colors hover:text-[#F0EDF9]">
              About
            </a>
            <a href="#testimonials" className="transition-colors hover:text-[#F0EDF9]">
              Testimonials
            </a>
            <a href="#contact" className="transition-colors hover:text-[#F0EDF9]">
              Contact
            </a>
          </div>

          <p className="text-xs text-[#A19DAA]">
            &copy; {new Date().getFullYear()} {SITE_META.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
