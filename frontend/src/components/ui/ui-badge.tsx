import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

export const uiBadgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors whitespace-nowrap",
  {
    variants: {
      variant: {
        primary: "bg-brand-primary-soft text-brand-primary",
        solidPrimary: "bg-brand-primary text-brand-primary-fg",
        accent: "bg-brand-accent-soft text-brand-accent",
        solidAccent: "bg-brand-accent text-brand-accent-fg",
        neutral: "bg-surface-subtle text-fg-secondary border border-border",
        success: "bg-status-success-soft text-status-success",
        warning: "bg-status-warning-soft text-status-warning",
        danger: "bg-status-danger-soft text-status-danger",
        info: "bg-status-info-soft text-status-info",
        souq: "bg-branch-souq-soft text-branch-souq",
        atara: "bg-branch-atara-soft text-branch-atara",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

export interface UiBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof uiBadgeVariants> {}

export function UiBadge({ className, variant, ...props }: UiBadgeProps) {
  return <span className={cn(uiBadgeVariants({ variant }), className)} {...props} />;
}
