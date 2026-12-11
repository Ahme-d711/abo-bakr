"use client";

import * as React from "react";
import { Check, MapPin, Store } from "lucide-react";
import { useTranslations } from "next-intl";
import { useStore, type SelectedBranch } from "@/components/providers/app-providers";
import { UiDialog } from "@/components/ui";
import { cn } from "@/lib/utils/cn";

export function BranchSwitcher({ className }: { className?: string }) {
  const t = useTranslations("branches");
  const tNav = useTranslations("nav");
  const { selectedBranch, setSelectedBranch, isHydrated } = useStore();
  const [open, setOpen] = React.useState(false);

  const activeLabel = !isHydrated
    ? tNav("allBranches")
    : selectedBranch === "all"
    ? tNav("allBranches")
    : t(`${selectedBranch}.short`);

  const options: { id: SelectedBranch; title: string; desc: string; dot: string }[] = [
    {
      id: "all",
      title: t("allCatalog"),
      desc: t("switcherDesc"),
      dot: "bg-brand-primary",
    },
    {
      id: "al-souq",
      title: t("al-souq.name"),
      desc: t("al-souq.tagline"),
      dot: "bg-branch-souq",
    },
    {
      id: "al-atara",
      title: t("al-atara.name"),
      desc: t("al-atara.tagline"),
      dot: "bg-branch-atara",
    },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface-subtle/80 px-3 text-xs font-semibold text-fg-primary hover:border-brand-primary/50 hover:bg-surface transition-colors cursor-pointer",
          className
        )}
      >
        <MapPin className="h-3.5 w-3.5 text-brand-accent shrink-0" />
        <span className="truncate max-w-[120px]">{activeLabel}</span>
      </button>

      <UiDialog
        open={open}
        onOpenChange={setOpen}
        title={t("switcherTitle")}
        description={t("switcherDesc")}
      >
        <div className="space-y-2.5">
          {options.map((opt) => {
            const active = selectedBranch === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSelectedBranch(opt.id);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-start justify-between gap-3 rounded-xl border p-4 text-start transition-all cursor-pointer",
                  active
                    ? "border-brand-primary bg-brand-primary-soft/50"
                    : "border-border bg-surface hover:border-border-strong hover:bg-surface-subtle/60"
                )}
              >
                <div className="flex items-start gap-3">
                  <span className={cn("mt-1.5 h-2.5 w-2.5 rounded-full shrink-0", opt.dot)} />
                  <div>
                    <p className="text-sm font-bold text-fg-primary">{opt.title}</p>
                    <p className="mt-0.5 text-xs text-fg-muted">{opt.desc}</p>
                  </div>
                </div>
                {active && (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-primary text-brand-primary-fg">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <p className="mt-4 flex items-center gap-1.5 text-[11px] text-fg-muted">
          <Store className="h-3.5 w-3.5 shrink-0" />
          <span>{t("demoNote")}</span>
        </p>
      </UiDialog>
    </>
  );
}
