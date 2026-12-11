"use client";

import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface UiSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  side?: "start" | "end";
  children: React.ReactNode;
  className?: string;
}

export function UiSheet({
  open,
  onOpenChange,
  title,
  description,
  side = "end",
  children,
  className,
}: UiSheetProps) {
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <BaseDialog.Popup
          className={cn(
            "fixed inset-y-0 z-50 flex w-[min(92vw,420px)] flex-col border-border bg-surface-elevated text-fg-primary shadow-lg transition-transform duration-200",
            side === "end"
              ? "end-0 border-s"
              : "start-0 border-e",
            className
          )}
        >
          <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
            <div className="space-y-0.5">
              {title && (
                <BaseDialog.Title className="text-base font-bold text-fg-primary">
                  {title}
                </BaseDialog.Title>
              )}
              {description && (
                <BaseDialog.Description className="text-xs text-fg-muted">
                  {description}
                </BaseDialog.Description>
              )}
            </div>
            <BaseDialog.Close
              aria-label="Close"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-fg-muted hover:bg-surface-subtle hover:text-fg-primary transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </BaseDialog.Close>
          </div>
          <div className="flex-1 overflow-y-auto p-5">{children}</div>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
