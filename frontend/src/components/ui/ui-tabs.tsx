"use client";

import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { cn } from "@/lib/utils/cn";

export const UiTabs = BaseTabs.Root;

export function UiTabsList({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseTabs.List>) {
  return (
    <BaseTabs.List
      className={cn(
        "inline-flex items-center gap-1 rounded-xl bg-surface-subtle p-1 border border-border",
        className
      )}
      {...props}
    />
  );
}

export function UiTabsTrigger({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseTabs.Tab>) {
  return (
    <BaseTabs.Tab
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium text-fg-secondary transition-all cursor-pointer",
        "hover:text-fg-primary data-[selected]:bg-surface data-[selected]:text-brand-primary data-[selected]:shadow-xs",
        className
      )}
      {...props}
    />
  );
}

export function UiTabsContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseTabs.Panel>) {
  return <BaseTabs.Panel className={cn("mt-4 outline-none", className)} {...props} />;
}
