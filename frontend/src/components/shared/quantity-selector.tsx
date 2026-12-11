"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  className?: string;
}

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 50,
  size = "md",
  className,
}: QuantitySelectorProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-lg border border-border-default bg-surface",
        size === "sm" ? "h-8" : "h-10",
        className
      )}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={cn(
          "flex items-center justify-center text-fg-secondary hover:text-fg-primary hover:bg-surface-subtle transition-colors disabled:opacity-40 cursor-pointer rounded-s-lg",
          size === "sm" ? "w-8 h-8" : "w-9 h-10"
        )}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span
        className={cn(
          "min-w-[2.25rem] text-center font-semibold text-fg-primary tabular-nums",
          size === "sm" ? "text-xs" : "text-sm"
        )}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={cn(
          "flex items-center justify-center text-fg-secondary hover:text-fg-primary hover:bg-surface-subtle transition-colors disabled:opacity-40 cursor-pointer rounded-e-lg",
          size === "sm" ? "w-8 h-8" : "w-9 h-10"
        )}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
