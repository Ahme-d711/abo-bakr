import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface UiEmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function UiEmptyState({
  icon,
  title,
  description,
  action,
  className,
}: UiEmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-default bg-surface-subtle/50 px-6 py-12 text-center",
        className
      )}
    >
      {icon && (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-primary-soft text-brand-primary">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-bold text-fg-primary">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-md text-sm text-fg-muted leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
