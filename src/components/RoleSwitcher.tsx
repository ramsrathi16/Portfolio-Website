"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import type { RoleMode } from "@/data/portfolio";

interface RoleSwitcherProps {
  role: RoleMode;
  onChange: (role: RoleMode) => void;
}

const ROLES: { id: RoleMode; label: string }[] = [
  { id: "editor", label: "Video Editor" },
  { id: "smm", label: "Social Media Manager" },
];

export function RoleSwitcher({ role, onChange }: RoleSwitcherProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const nextIndex =
        e.key === "ArrowRight"
          ? (index + 1) % ROLES.length
          : (index - 1 + ROLES.length) % ROLES.length;
      onChange(ROLES[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="mx-auto flex w-[90%] max-w-[1280px] justify-center py-3 sm:py-4">
      <div
        role="tablist"
        aria-label="Switch professional portfolio mode"
        className="surface-3d inline-flex w-full max-w-md items-center rounded-full p-1.5 sm:w-auto sm:max-w-none"
      >
        {ROLES.map((item, idx) => {
          const isSelected = role === item.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`role-tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls="role-portfolio-panel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onChange(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`relative flex-1 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold tracking-tight transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5] sm:flex-initial sm:px-7 sm:py-2.5 sm:text-sm ${
                isSelected ? "" : "text-[#A1A1AA] hover:text-[#F5F5F5]"
              }`}
              style={isSelected ? { color: "var(--accent-ink)" } : undefined}
            >
              {isSelected && (
                <motion.span
                  layoutId="role-switcher-pill"
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 34,
                    mass: 0.8,
                  }}
                  className="accent-transition absolute inset-0 rounded-full"
                  style={{
                    background:
                      "linear-gradient(180deg, var(--accent-cta-top) 0%, var(--accent-cta-bottom) 100%)",
                    boxShadow:
                      "inset 0 1px 0 rgba(255, 255, 255, 0.32), 0 6px 18px -4px var(--accent-glow)",
                  }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
