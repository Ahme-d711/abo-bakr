import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface UiLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export const UiLabel = React.forwardRef<HTMLLabelElement, UiLabelProps>(
  ({ className, required, children, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          "text-sm font-medium text-fg-primary leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
          className
        )}
        {...props}
      >
        {children}
        {required && (
          <span className="text-status-danger ms-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
    );
  }
);
UiLabel.displayName = "UiLabel";
