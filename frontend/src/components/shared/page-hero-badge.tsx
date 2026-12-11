"use client";

import * as React from "react";
import { motion } from "motion/react";
import { smoothEase } from "./motion-primitives";
import { cn } from "@/lib/utils/cn";

export interface PageHeroBadgeProps {
  icon?: React.ReactNode;
  label: string;
  className?: string;
}

export function PageHeroBadge({ icon, label, className }: PageHeroBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: smoothEase }}
      className={cn(
        "relative inline-flex overflow-hidden rounded-full p-[1.5px] shadow-xs",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="animate-beam-spin absolute inset-[-120%] bg-[conic-gradient(from_0deg,transparent_0_230deg,var(--brand-accent)_300deg,var(--brand-primary)_360deg)]"
      />
      <span className="relative inline-flex items-center gap-2 rounded-full bg-surface px-4 py-1.5 text-xs font-extrabold text-fg-primary">
        {icon}
        <span>{label}</span>
      </span>
    </motion.div>
  );
}
