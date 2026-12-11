import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface UiInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const UiInput = React.forwardRef<HTMLInputElement, UiInputProps>(
  ({ className, hasError, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        aria-invalid={hasError || undefined}
        className={cn(
          "flex h-10 w-full rounded-lg border bg-surface px-3.5 py-2 text-sm text-fg-primary text-right placeholder:text-right placeholder:text-fg-muted transition-colors",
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
UiInput.displayName = "UiInput";
