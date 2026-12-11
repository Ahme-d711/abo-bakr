import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export const uiButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer select-none disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "btn-sheen bg-brand-primary text-brand-primary-fg hover:bg-brand-primary-hover shadow-xs hover:shadow-[0_10px_24px_-8px_color-mix(in_srgb,var(--brand-primary)_60%,transparent)]",
        accent:
          "btn-sheen bg-brand-accent text-brand-accent-fg hover:bg-brand-accent-hover shadow-xs hover:shadow-[0_10px_24px_-8px_color-mix(in_srgb,var(--brand-accent)_65%,transparent)]",
        secondary:
          "bg-surface-subtle text-fg-primary border border-border hover:bg-surface-muted hover:border-border-strong",
        outline:
          "border border-border-default bg-surface text-fg-primary hover:border-brand-primary hover:bg-brand-primary-soft/60 hover:text-brand-primary",
        ghost: "text-fg-secondary hover:bg-brand-primary-soft/50 hover:text-brand-primary",
        destructive:
          "bg-destructive text-destructive-foreground hover:opacity-90 shadow-xs",
        link: "text-brand-primary underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        xs: "h-8 px-2.5 text-xs rounded-md",
        sm: "h-9 px-3.5 text-xs rounded-lg",
        md: "h-10 px-4 text-sm rounded-lg",
        lg: "h-12 px-6 text-base rounded-xl",
        icon: "h-10 w-10 rounded-lg",
        "icon-sm": "h-8 w-8 rounded-md",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface UiButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof uiButtonVariants> {
  isLoading?: boolean;
}

export const UiButton = React.forwardRef<HTMLButtonElement, UiButtonProps>(
  ({ className, variant, size, isLoading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(uiButtonVariants({ variant, size }), className)}
        {...props}
      >
        {isLoading && <Loader2 className="h-4 w-4 animate-spin shrink-0" />}
        {children}
      </button>
    );
  }
);
UiButton.displayName = "UiButton";
