"use client";

import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface UiCheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
  className?: string;
  "aria-label"?: string;
}

export function UiCheckbox({
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  id,
  className,
  "aria-label": ariaLabel,
}: UiCheckboxProps) {
  return (
    <BaseCheckbox.Root
      id={id}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(
        "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-border-default bg-surface transition-colors cursor-pointer",
        "data-[checked]:bg-brand-primary data-[checked]:border-brand-primary data-[checked]:text-brand-primary-fg",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      <BaseCheckbox.Indicator className="flex items-center justify-center text-current">
        <Check className="h-3.5 w-3.5 stroke-[2.75]" />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}
