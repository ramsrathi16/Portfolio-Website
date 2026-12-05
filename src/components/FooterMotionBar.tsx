"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Play, Plus } from "lucide-react";

type CurvePresetId = "easeOut" | "snapCut" | "overshoot";

interface CurvePreset {
  id: CurvePresetId;
  label: string;
  cubic: [number, number, number, number];
  svgPath: string;
  h1: [number, number];
  h2: [number, number];
}

const CURVE_PRESETS: CurvePreset[] = [
  {
    id: "easeOut",
    label: "Ease Out",
    cubic: [0.22, 1, 0.36, 1],
    svgPath: "M 6 24 C 12 4, 24 4, 42 4",
    h1: [12, 4],
    h2: [24, 4],
  },
  {
    id: "snapCut",
    label: "Snap Cut",
    cubic: [0.85, 0, 0.15, 1],
    svgPath: "M 6 24 C 34 24, 14 4, 42 4",
    h1: [34, 24],
    h2: [14, 4],
  },
  {
    id: "overshoot",
    label: "Spring Whip",
    cubic: [0.34, 1.56, 0.64, 1],
    svgPath: "M 6 24 C 18 -2, 30 2, 42 4",
    h1: [18, 2],
    h2: [30, 2],
  },
];

type ShapeKind = "diamond" | "circle" | "square";

interface PlaygroundShape {
  id: number;
  kind: ShapeKind;
  filledAccent: boolean;
}

const INITIAL_SHAPES: PlaygroundShape[] = [
  { id: 1, kind: "diamond", filledAccent: true },
];

export function FooterMotionBar() {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const [curveIdx, setCurveIdx] = useState(0);
  const [shapes, setShapes] = useState<PlaygroundShape[]>(INITIAL_SHAPES);
  const [playNonce, setPlayNonce] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const preset = CURVE_PRESETS[curveIdx];

  const handleAddShape = () => {
    setShapes((prev) => {
      if (prev.length >= 5) return INITIAL_SHAPES;
      const kinds: ShapeKind[] = ["diamond", "circle", "square"];
      const nextKind = kinds[prev.length % kinds.length];
      return [
        ...prev,
        {
          id: Date.now() + prev.length,
          kind: nextKind,
          filledAccent: prev.length % 2 === 0,
        },
      ];
    });
  };

  const handlePlay = () => {
    setFlipped((f) => !f);
    setPlayNonce((n) => n + 1);
  };

  const handleCycleCurve = () => {
    setCurveIdx((i) => (i + 1) % CURVE_PRESETS.length);
  };

  return (
    <div
      aria-label="Interactive motion curve playground"
      className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#26252E]/80 pb-6"
    >
      {/* Left Controls: + Add shape, Bezier Curve Toggle, Play Button */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleAddShape}
          className="surface-3d surface-3d-interactive inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#F5F5F5]"
        >
          <Plus className="h-3.5 w-3.5 text-[var(--accent-readable)]" />
          <span>{shapes.length >= 5 ? "Reset shapes" : "Add shape"}</span>
        </button>

        {/* Interactive SVG Cubic-Bezier Graph Toggle */}
        <button
          type="button"
          onClick={handleCycleCurve}
          title={`Easing: ${preset.label} (click to switch)`}
          className="surface-3d surface-3d-interactive group inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-1 text-[11px] text-[#A1A1AA] hover:text-[#F5F5F5]"
        >
          <svg
            width="48"
            height="28"
            viewBox="0 0 48 28"
            fill="none"
            aria-hidden="true"
            className="overflow-visible"
          >
            <line
              x1="6"
              y1="24"
              x2={preset.h1[0]}
              y2={preset.h1[1]}
              stroke="#3F3F46"
              strokeWidth="1"
            />
            <line
              x1="42"
              y1="4"
              x2={preset.h2[0]}
              y2={preset.h2[1]}
              stroke="#3F3F46"
              strokeWidth="1"
            />
            <path
              d={preset.svgPath}
              stroke="#F5F5F5"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <rect
              x="4"
              y="22"
              width="4"
              height="4"
              fill="var(--accent-readable)"
              className="accent-transition"
            />
            <rect
              x="40"
              y="2"
              width="4"
              height="4"
              fill="var(--accent-readable)"
              className="accent-transition"
            />
            <circle cx={preset.h1[0]} cy={preset.h1[1]} r="2" fill="#0B0B0D" stroke="#A1A1AA" strokeWidth="1" />
            <circle cx={preset.h2[0]} cy={preset.h2[1]} r="2" fill="#0B0B0D" stroke="#A1A1AA" strokeWidth="1" />
          </svg>
          <span className="hidden sm:inline">{preset.label}</span>
        </button>

        {/* Tactile Play Keyframe Button */}
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Play motion curve preview"
          className="btn-tactile inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
        >
          <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
        </button>
      </div>

      {/* Draggable / Animatable Keyframe Shapes Track */}
      <div
        ref={trackRef}
        className="relative flex min-h-[34px] flex-1 items-center gap-3 overflow-hidden px-2"
      >
        {shapes.map((shape, idx) => (
          <motion.div
            key={`${shape.id}-${playNonce}`}
            drag={!shouldReduceMotion}
            dragConstraints={trackRef}
            dragElastic={0.2}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            initial={
              playNonce > 0 && !shouldReduceMotion
                ? { x: flipped ? 0 : 120, rotate: 0 }
                : false
            }
            animate={
              playNonce > 0 && !shouldReduceMotion
                ? { x: flipped ? 120 : 0, rotate: flipped ? 180 : 0 }
                : { x: 0 }
            }
            transition={{
              duration: 0.95,
              delay: idx * 0.06,
              ease: preset.cubic,
            }}
            className="cursor-grab active:cursor-grabbing"
            title="Drag or press Play"
          >
            {shape.kind === "diamond" && (
              <span
                className="accent-transition block h-4 w-4 rotate-45 rounded-[3px]"
                style={{
                  backgroundColor: shape.filledAccent ? "var(--accent-readable)" : "#F5F5F5",
                }}
              />
            )}
            {shape.kind === "circle" && (
              <span
                className="accent-transition block h-4 w-4 rounded-full"
                style={{
                  backgroundColor: shape.filledAccent ? "var(--accent-readable)" : "#F5F5F5",
                }}
              />
            )}
            {shape.kind === "square" && (
              <span
                className="accent-transition block h-4 w-4 rounded-[3px] border"
                style={{
                  borderColor: shape.filledAccent ? "var(--accent-readable)" : "#F5F5F5",
                  backgroundColor: "transparent",
                }}
              />
            )}
          </motion.div>
        ))}
      </div>

      <span className="hidden text-[11px] tracking-wide text-[#A19DAA] md:inline">
        Drag shapes • Test easing
      </span>
    </div>
  );
}
