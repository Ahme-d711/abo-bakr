"use client";

import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { cn } from "@/lib/utils/cn";

export interface UiTooltipProps {
  content: React.ReactNode;
  children: React.ReactElement;
  className?: string;
}

export function UiTooltip({ content, children, className }: UiTooltipProps) {
  return (
    <BaseTooltip.Provider delay={200}>
      <BaseTooltip.Root>
        <BaseTooltip.Trigger render={children} />
        <BaseTooltip.Portal>
          <BaseTooltip.Positioner sideOffset={6}>
            <BaseTooltip.Popup
              className={cn(
                "z-50 rounded-lg bg-fg-primary px-2.5 py-1.5 text-xs font-medium text-fg-inverse shadow-md",
                className
              )}
            >
              {content}
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </BaseTooltip.Provider>
  );
}
