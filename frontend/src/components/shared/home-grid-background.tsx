"use client";

import * as React from "react";
import { motion } from "motion/react";

const CELL_SIZE = 84;

interface GridTile {
  col: number;
  row: number;
  tone: "primary" | "accent" | "subtle";
  baseOpacity: number;
  pulse?: boolean;
  delay?: number;
  duration?: number;
}

/**
 * Spacious 84px architectural grid tiles aligned to grid intersections
 * so SSR and client hydration always match with zero layout shift.
 */
const ACCENT_TILES: GridTile[] = [
  // Hero band
  { col: 1, row: 0, tone: "primary", baseOpacity: 0.085, pulse: true, delay: 0.2, duration: 7.5 },
  { col: 3, row: 1, tone: "accent", baseOpacity: 0.095 },
  { col: 6, row: 0, tone: "subtle", baseOpacity: 0.075 },
  { col: 9, row: 2, tone: "accent", baseOpacity: 0.1, pulse: true, delay: 1.4, duration: 8 },
  { col: 13, row: 1, tone: "primary", baseOpacity: 0.08 },
  { col: 16, row: 3, tone: "accent", baseOpacity: 0.09, pulse: true, delay: 0.9, duration: 7 },
  { col: 2, row: 5, tone: "accent", baseOpacity: 0.085, pulse: true, delay: 2.1, duration: 8 },
  { col: 11, row: 5, tone: "primary", baseOpacity: 0.075 },

  // Trust & Categories band
  { col: 1, row: 8, tone: "primary", baseOpacity: 0.08 },
  { col: 5, row: 9, tone: "accent", baseOpacity: 0.1, pulse: true, delay: 0.6, duration: 8.5 },
  { col: 10, row: 8, tone: "primary", baseOpacity: 0.08 },
  { col: 15, row: 10, tone: "accent", baseOpacity: 0.085, pulse: true, delay: 1.8, duration: 7.5 },
  { col: 3, row: 13, tone: "primary", baseOpacity: 0.09, pulse: true, delay: 1.1, duration: 9 },
  { col: 12, row: 14, tone: "accent", baseOpacity: 0.085 },
  { col: 17, row: 12, tone: "subtle", baseOpacity: 0.08 },

  // Mid-page bands (Featured, Promo, Branches)
  { col: 2, row: 18, tone: "accent", baseOpacity: 0.09 },
  { col: 7, row: 19, tone: "primary", baseOpacity: 0.09, pulse: true, delay: 0.5, duration: 7.5 },
  { col: 13, row: 18, tone: "accent", baseOpacity: 0.085 },
  { col: 16, row: 21, tone: "primary", baseOpacity: 0.08, pulse: true, delay: 2.2, duration: 8.5 },
  { col: 4, row: 24, tone: "primary", baseOpacity: 0.085 },
  { col: 10, row: 25, tone: "accent", baseOpacity: 0.1, pulse: true, delay: 1.3, duration: 7.5 },
  { col: 15, row: 24, tone: "primary", baseOpacity: 0.08 },

  // Lower-page bands (Best Sellers, Seasonal, Story, Care)
  { col: 1, row: 29, tone: "accent", baseOpacity: 0.085, pulse: true, delay: 0.8, duration: 8 },
  { col: 8, row: 31, tone: "primary", baseOpacity: 0.09 },
  { col: 14, row: 30, tone: "accent", baseOpacity: 0.09, pulse: true, delay: 1.6, duration: 7.5 },
  { col: 5, row: 35, tone: "primary", baseOpacity: 0.09, pulse: true, delay: 0.4, duration: 8.5 },
  { col: 11, row: 36, tone: "accent", baseOpacity: 0.09 },
  { col: 16, row: 35, tone: "primary", baseOpacity: 0.08 },
  { col: 2, row: 40, tone: "accent", baseOpacity: 0.085 },
  { col: 9, row: 41, tone: "primary", baseOpacity: 0.09, pulse: true, delay: 1.4, duration: 7.5 },
  { col: 14, row: 40, tone: "accent", baseOpacity: 0.08 },
];

function getToneFill(tone: GridTile["tone"]): string {
  if (tone === "primary") return "var(--brand-primary)";
  if (tone === "accent") return "var(--brand-accent)";
  return "var(--border-strong)";
}

export function HomeGridBackground() {
  const patternId = React.useId();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <svg
        className="h-full w-full text-border-default/24 dark:text-border-default/18"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={patternId}
            width={CELL_SIZE}
            height={CELL_SIZE}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={`M ${CELL_SIZE} 0 L 0 0 0 ${CELL_SIZE}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>

        {/* Subtle Spacious Architectural Grid Lines */}
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />

        {/* Scattered Brand-Colored Accent Squares */}
        {ACCENT_TILES.map((tile, idx) => {
          const x = tile.col * CELL_SIZE + 2;
          const y = tile.row * CELL_SIZE + 2;
          const size = CELL_SIZE - 4;
          const fill = getToneFill(tile.tone);

          if (tile.pulse) {
            return (
              <motion.rect
                key={idx}
                x={x}
                y={y}
                width={size}
                height={size}
                rx={8}
                fill={fill}
                initial={{ opacity: tile.baseOpacity * 0.45 }}
                animate={{
                  opacity: [
                    tile.baseOpacity * 0.45,
                    tile.baseOpacity * 1.45,
                    tile.baseOpacity * 0.45,
                  ],
                }}
                transition={{
                  duration: tile.duration ?? 7.5,
                  delay: tile.delay ?? 0,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            );
          }

          return (
            <rect
              key={idx}
              x={x}
              y={y}
              width={size}
              height={size}
              rx={8}
              fill={fill}
              opacity={tile.baseOpacity}
            />
          );
        })}
      </svg>

      {/* Soft top & bottom edge feathering */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-canvas/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-canvas/85 to-transparent" />
    </div>
  );
}
