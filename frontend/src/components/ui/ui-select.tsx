import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface UiSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export const UiSelect = React.forwardRef<HTMLSelectElement, UiSelectProps>(
  ({ className, hasError, children, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <select
          ref={ref}
          aria-invalid={hasError || undefined}
          className={cn(
            "flex h-10 w-full appearance-none rounded-lg border bg-surface ps-3.5 pe-9 py-2 text-sm text-fg-primary transition-colors cursor-pointer",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-brand-primary",
            "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-surface-subtle",
            hasError
              ? "border-status-danger focus-visible:ring-status-danger"
              : "border-input hover:border-border-strong",
            className
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 end-3 h-4 w-4 -translate-y-1/2 text-fg-muted"
          aria-hidden="true"
        />
      </div>
    );
  }
);
UiSelect.displayName = "UiSelect";
