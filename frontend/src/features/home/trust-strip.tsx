"use client";

import { Award, Banknote, Store, Truck } from "lucide-react";
import { useTranslations } from "next-intl";
import { StaggerGrid, StaggerItem } from "@/components/shared/motion-primitives";

export function TrustStrip() {
  const t = useTranslations("trust");

  const items = [
    { icon: Award, title: t("qualityTitle"), desc: t("qualityDesc") },
    { icon: Banknote, title: t("codTitle"), desc: t("codDesc") },
    { icon: Truck, title: t("deliveryTitle"), desc: t("deliveryDesc") },
    { icon: Store, title: t("branchesTitle"), desc: t("branchesDesc") },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <StaggerGrid
        staggerDelay={0.08}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {items.map(({ icon: Icon, title, desc }) => (
          <StaggerItem key={title}>
            <div className="group relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-xs transition-colors duration-300 hover:border-brand-primary/40 hover:bg-surface-elevated">
              {/* Signature vertical side accent bar */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-3 start-0 w-1 origin-center scale-y-0 rounded-full bg-brand-accent transition-transform duration-300 ease-out group-hover:scale-y-100"
              />
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-primary-soft text-brand-primary transition-all duration-300 ease-out group-hover:rotate-6 group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-brand-primary-fg">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-fg-primary transition-colors group-hover:text-brand-primary">
                  {title}
                </h2>
                <p className="mt-1 text-xs text-fg-muted leading-relaxed">{desc}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
