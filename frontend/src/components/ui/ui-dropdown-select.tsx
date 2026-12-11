"use client";

import * as React from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface UiDropdownOption {
  value: string;
  label: string;
}

export interface UiDropdownSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  options: UiDropdownOption[];
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  hasError?: boolean;
}

export function UiDropdownSelect({
  value,
  onValueChange,
  options,
  placeholder,
  ariaLabel,
  className,
  hasError,
}: UiDropdownSelectProps) {
  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <BaseSelect.Root
      value={value}
      onValueChange={(val) => {
        if (typeof val === "string") onValueChange(val);
      }}
    >
      <BaseSelect.Trigger
        aria-label={ariaLabel}
        className={cn(
          "group inline-flex h-10 w-full items-center justify-between gap-2 rounded-xl border bg-surface px-3.5 text-sm font-semibold text-fg-primary shadow-xs transition-all cursor-pointer",
          "hover:border-brand-primary/60 hover:bg-surface-elevated",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          "data-[popup-open]:border-brand-primary data-[popup-open]:ring-2 data-[popup-open]:ring-brand-primary/20",
          hasError ? "border-status-danger" : "border-border-default",
          className
        )}
      >
        <span className="truncate">
          {selectedOption?.label ?? placeholder ?? ""}
        </span>
        <BaseSelect.Icon className="shrink-0 text-fg-muted transition-transform duration-200 group-data-[popup-open]:rotate-180 group-data-[popup-open]:text-brand-primary">
          <ChevronDown className="h-4 w-4" />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>

      <BaseSelect.Portal>
        <BaseSelect.Positioner sideOffset={8} alignItemWithTrigger={false} className="z-50">
          <BaseSelect.Popup
            className={cn(
              "min-w-[var(--anchor-width)] overflow-hidden rounded-2xl border border-border-default bg-surface-elevated p-1.5 text-fg-primary shadow-xl outline-none",
              "transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0"
            )}
          >
            {options.map((opt) => (
              <BaseSelect.Item
                key={opt.value}
                value={opt.value}
                className={cn(
                  "flex cursor-pointer select-none items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm font-medium text-fg-secondary outline-none transition-colors",
                  "data-[highlighted]:bg-brand-primary-soft data-[highlighted]:text-brand-primary",
                  "data-[selected]:font-bold data-[selected]:text-brand-primary"
                )}
              >
                <BaseSelect.ItemText>{opt.label}</BaseSelect.ItemText>
                <BaseSelect.ItemIndicator className="text-brand-primary">
                  <Check className="h-4 w-4 stroke-[2.5]" />
                </BaseSelect.ItemIndicator>
              </BaseSelect.Item>
            ))}
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
