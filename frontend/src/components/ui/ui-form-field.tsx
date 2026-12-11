import * as React from "react";
import { UiLabel } from "./ui-label";
import { cn } from "@/lib/utils/cn";

export interface UiFormFieldProps {
  label: string;
  htmlFor?: string;
  required?: boolean;
  helperText?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export function UiFormField({
  label,
  htmlFor,
  required,
  helperText,
  error,
  children,
  className,
}: UiFormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <UiLabel htmlFor={htmlFor} required={required}>
        {label}
      </UiLabel>
      {children}
      {error ? (
        <p role="alert" className="text-xs font-medium text-status-danger">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-xs text-fg-muted">{helperText}</p>
      ) : null}
    </div>
  );
}
