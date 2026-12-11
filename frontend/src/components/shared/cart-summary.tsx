"use client";

import { Banknote, ShieldCheck, Truck } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/types";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/config/site";
import { UiCard, UiCardContent, UiCardHeader, UiCardTitle, UiSeparator } from "@/components/ui";

export interface CartSummaryProps {
  subtotal: number;
  deliveryFee: number;
  total: number;
  action?: React.ReactNode;
  title?: string;
}

export function CartSummary({
  subtotal,
  deliveryFee,
  total,
  action,
  title,
}: CartSummaryProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("cart");

  const remainingForFree = Math.max(0, siteConfig.freeDeliveryThreshold - subtotal);
  const progress = Math.min(100, Math.round((subtotal / siteConfig.freeDeliveryThreshold) * 100));

  return (
    <UiCard className="sticky top-24">
      <UiCardHeader>
        <UiCardTitle>{title ?? t("total")}</UiCardTitle>
      </UiCardHeader>
      <UiCardContent className="space-y-4">
        {/* Free delivery progress */}
        {subtotal > 0 && (
          <div className="rounded-xl bg-surface-subtle p-3.5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-fg-primary">
              <Truck className="h-4 w-4 text-brand-primary shrink-0" />
              <span>
                {remainingForFree > 0
                  ? t("freeDeliveryProgress", {
                      amount: formatPrice(remainingForFree, locale),
                    })
                  : t("freeDeliveryUnlocked")}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
              <div
                className="h-full rounded-full bg-brand-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="space-y-2.5 text-sm">
          <div className="flex items-center justify-between text-fg-secondary">
            <span>{t("subtotal")}</span>
            <span className="font-semibold text-fg-primary">{formatPrice(subtotal, locale)}</span>
          </div>
          <div className="flex items-center justify-between text-fg-secondary">
            <span>{t("deliveryFee")}</span>
            <span className="font-semibold text-fg-primary">
              {deliveryFee === 0 ? t("freeDelivery") : formatPrice(deliveryFee, locale)}
            </span>
          </div>
        </div>

        <UiSeparator />

        <div className="flex items-center justify-between text-base font-extrabold text-fg-primary">
          <span>{t("total")}</span>
          <span className="text-brand-primary text-lg">{formatPrice(total, locale)}</span>
        </div>

        {action && <div className="pt-1">{action}</div>}

        <div className="rounded-xl border border-brand-primary/20 bg-brand-primary-soft/40 p-3 flex items-start gap-2.5 text-xs text-fg-secondary">
          <Banknote className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
          <span>{t("codNote")}</span>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-fg-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-brand-primary shrink-0" />
          <span>
            {locale === "ar"
              ? "الأسعار ورسوم التوصيل بيانات عرض تجريبية"
              : "Prices & delivery fee are demonstration values"}
          </span>
        </div>
      </UiCardContent>
    </UiCard>
  );
}
