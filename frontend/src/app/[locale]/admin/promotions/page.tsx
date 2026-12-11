"use client";

import * as React from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import type { Locale, Promotion } from "@/types";
import { mockPromotions } from "@/mocks/promotions";
import { UiBadge, UiButton, UiCard, UiCardContent } from "@/components/ui";

export default function AdminPromotionsPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("admin");
  const [promotions, setPromotions] = React.useState<Promotion[]>(mockPromotions);

  const toggleActive = (id: string) => {
    setPromotions((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p))
    );
    toast.success(
      locale === "ar"
        ? "تم تحديث حالة العرض (تجريبي)"
        : "Promotion status updated (demo)"
    );
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-extrabold text-fg-primary">{t("nav.promotions")}</h2>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {promotions.map((promo) => (
          <UiCard key={promo.id} className="overflow-hidden">
            <div className="relative h-40 w-full bg-surface-subtle">
              <Image
                src={promo.image}
                alt={locale === "ar" ? promo.titleAr : promo.titleEn}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute top-3 start-3">
                <UiBadge variant={promo.isActive ? "success" : "neutral"}>
                  {promo.isActive
                    ? locale === "ar"
                      ? "نشط"
                      : "Active"
                    : locale === "ar"
                    ? "متوقف"
                    : "Paused"}
                </UiBadge>
              </div>
            </div>
            <UiCardContent className="p-5 space-y-3">
              <div>
                <h3 className="text-base font-bold text-fg-primary">
                  {locale === "ar" ? promo.titleAr : promo.titleEn}
                </h3>
                <p className="mt-1 text-xs text-fg-secondary line-clamp-2">
                  {locale === "ar" ? promo.subtitleAr : promo.subtitleEn}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <UiBadge variant="accent">{promo.placement}</UiBadge>
                <UiButton
                  size="xs"
                  variant={promo.isActive ? "outline" : "primary"}
                  onClick={() => toggleActive(promo.id)}
                >
                  {promo.isActive
                    ? locale === "ar"
                      ? "إيقاف العرض"
                      : "Pause"
                    : locale === "ar"
                    ? "تفعيل العرض"
                    : "Activate"}
                </UiButton>
              </div>
            </UiCardContent>
          </UiCard>
        ))}
      </div>
    </div>
  );
}
