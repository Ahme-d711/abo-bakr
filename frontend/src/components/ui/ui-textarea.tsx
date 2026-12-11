import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface UiTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const UiTextarea = React.forwardRef<HTMLTextAreaElement, UiTextareaProps>(
  ({ className, hasError, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        aria-invalid={hasError || undefined}
        className={cn(
          "flex min-h-[96px] w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-fg-primary placeholder:text-fg-muted transition-colors resize-y",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-brand-primary",
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-surface-subtle",
          hasError
            ? "border-status-danger focus-visible:ring-status-danger"
            : "border-input hover:border-border-strong",
          className
        )}
        {...props}
      />
    );
  }
);
UiTextarea.displayName = "UiTextarea";
