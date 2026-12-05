"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import type { RoleMode } from "@/data/portfolio";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { RoleSwitcher } from "@/components/RoleSwitcher";
import { VideoPortfolio } from "@/components/VideoPortfolio";
import { SocialPortfolio } from "@/components/SocialPortfolio";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingCta } from "@/components/FloatingCta";
import { BackgroundAtmosphere } from "@/components/BackgroundAtmosphere";

export default function HomePage() {
  const [role, setRole] = useState<RoleMode>("editor");

  useEffect(() => {
    document.documentElement.setAttribute("data-role", role);
  }, [role]);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div
          data-role={role}
          data-theme-root=""
          className="relative min-h-screen bg-[#0B0B0D] text-[#F5F5F5]"
        >
          <BackgroundAtmosphere role={role} />

          <Navbar />

          <main className="relative z-10">
            <Hero />

            {/* Signature Role Switcher */}
            <section aria-label="Role selector" className="relative z-10">
              <RoleSwitcher role={role} onChange={setRole} />
            </section>

            {/* Dynamic Role Portfolio + Services */}
            <div
              id="work"
              role="tabpanel"
              aria-labelledby={`role-tab-${role}`}
              className="scroll-mt-20"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={role}
                  id="role-portfolio-panel"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mx-auto w-[90%] max-w-[1280px] pt-4 pb-12 sm:pt-6 sm:pb-16">
                    {role === "editor" ? <VideoPortfolio /> : <SocialPortfolio />}
                  </div>

                  <ServicesSection role={role} />
                </motion.div>
              </AnimatePresence>
            </div>

            <AboutSection />
            <TestimonialsSection />
            <ContactSection />
          </main>

          <Footer />
          <FloatingCta />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
