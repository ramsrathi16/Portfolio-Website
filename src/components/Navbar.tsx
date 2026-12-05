"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Monogram } from "./BrandMarks";

const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "work", label: "Work", href: "#work" },
  { id: "about", label: "About", href: "#about" },
  { id: "testimonials", label: "Testimonials", href: "#testimonials" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const sectionIds = ["home", "work", "about", "testimonials", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#0B0B0D]/90 py-2.5 backdrop-blur-md"
          : "border-b border-transparent bg-transparent py-4"
      }`}
    >
      {/* Subtle top scroll-progress hairline */}
      <div
        aria-hidden="true"
        className="accent-transition pointer-events-none absolute bottom-0 left-0 h-[1.5px] origin-left transition-opacity duration-300"
        style={{
          width: "100%",
          transform: `scaleX(${scrollProgress})`,
          backgroundColor: "var(--accent-readable)",
          opacity: scrolled ? 0.9 : 0,
        }}
      />
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-[90%] max-w-[1280px] items-center justify-between"
      >
        {/* Left: Original tr monogram + borderless "Available for Work" status on mobile & desktop */}
        <div className="flex items-center gap-3.5 sm:gap-4">
          <a
            href="#home"
            aria-label="Tejas Rathi Home"
            className="group flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-readable)]"
          >
            <Monogram className="h-6 w-auto transition-transform duration-300 group-hover:scale-105 sm:h-7" />
          </a>
          <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-wide text-[#F5F5F5]/85 sm:text-xs">
            <span
              aria-hidden="true"
              className="available-dot-pulse inline-block h-2 w-2 shrink-0 rounded-full"
            />
            <span className="whitespace-nowrap">Available for Work</span>
          </span>
        </div>

        {/* Center: Dimensional desktop anchor links */}
        <ul className="surface-3d hidden items-center gap-1 rounded-full px-2 py-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative inline-flex items-center px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-300 ${
                    isActive ? "text-[#F5F5F5]" : "text-[#A1A1AA] hover:text-[#F5F5F5]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="accent-transition absolute inset-x-3.5 bottom-0.5 h-[1.5px] rounded-full"
                      style={{ backgroundColor: "var(--accent-readable)" }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Dimensional Contact CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="surface-3d surface-3d-interactive group hidden items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium text-[#F5F5F5] md:inline-flex"
          >
            <span>Contact</span>
            <ArrowUpRight className="accent-transition h-3.5 w-3.5 text-[var(--accent-readable)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="surface-3d inline-flex h-9 w-9 items-center justify-center rounded-full text-[#F5F5F5] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-white/[0.08] bg-[#0B0B0D]/95 px-5 py-5 backdrop-blur-lg md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {[...NAV_LINKS, { id: "contact", label: "Contact", href: "#contact" }].map(
                (item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={() => {
                          setActiveSection(item.id);
                          setMobileOpen(false);
                        }}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-base font-medium text-[#F5F5F5] transition-colors hover:bg-[#17181C]"
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            className="accent-transition h-2 w-2 rounded-full"
                            style={{ backgroundColor: "var(--accent-readable)" }}
                          />
                        )}
                      </a>
                    </li>
                  );
                }
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
