"use client";

import { Banknote, CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/types";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/config/site";
import {
  UiCard,
  UiCardContent,
  UiCardHeader,
  UiCardTitle,
  UiSeparator,
} from "@/components/ui";
import { smoothEase } from "./motion-primitives";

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
  const progress = Math.min(
    100,
    Math.round((subtotal / siteConfig.freeDeliveryThreshold) * 100)
  );

  return (
    <UiCard className="sticky top-24 overflow-hidden border-border-default shadow-md">
      {/* Subtle Top Brand Gradient Accent */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-l from-brand-primary via-brand-accent to-brand-primary"
      />

      <UiCardHeader className="pb-4">
        <UiCardTitle className="text-lg font-extrabold">{title ?? "ملخص الطلب"}</UiCardTitle>
      </UiCardHeader>

      <UiCardContent className="space-y-5">
        {/* Animated Free Delivery Progress */}
        {subtotal > 0 && (
          <div className="rounded-2xl border border-brand-primary/20 bg-brand-primary-soft/45 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-fg-primary">
              {remainingForFree > 0 ? (
                <>
                  <Truck className="h-4 w-4 text-brand-primary shrink-0" />
                  <span>
                    {t("freeDeliveryProgress", {
                      amount: formatPrice(remainingForFree, locale),
                    })}
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4 text-status-success shrink-0" />
                  <span className="text-status-success">{t("freeDeliveryUnlocked")}</span>
                </>
              )}
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.55, ease: smoothEase }}
                className="h-full rounded-full bg-gradient-to-l from-brand-primary via-brand-accent to-brand-primary"
              />
            </div>
          </div>
        )}

        {/* Pricing Breakdown */}
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between text-fg-secondary">
            <span>{t("subtotal")}</span>
            <span className="font-bold text-fg-primary tabular-nums">
              {formatPrice(subtotal, locale)}
            </span>
          </div>
          <div className="flex items-center justify-between text-fg-secondary">
            <span>{t("deliveryFee")}</span>
            <span className="font-bold text-fg-primary">
              {deliveryFee === 0 ? (
                <span className="text-status-success">{t("freeDelivery")}</span>
              ) : (
                formatPrice(deliveryFee, locale)
              )}
            </span>
          </div>
        </div>

        <UiSeparator />

        {/* Highlighted Total Box */}
        <div className="flex items-center justify-between rounded-2xl bg-surface-subtle/80 px-4 py-3.5">
          <span className="text-sm font-extrabold text-fg-primary">{t("total")}</span>
          <span className="text-xl font-black text-brand-primary tabular-nums">
            {formatPrice(total, locale)}
          </span>
        </div>

        {action && <div className="pt-1">{action}</div>}

        {/* COD Reassurance Pill */}
        <div className="rounded-2xl border border-brand-primary/20 bg-brand-primary-soft/35 p-3.5 flex items-start gap-2.5 text-xs text-fg-secondary leading-relaxed">
          <Banknote className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
          <span>{t("codNote")}</span>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-fg-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-brand-primary shrink-0" />
          <span>الأسعار ورسوم التوصيل بيانات عرض تجريبية</span>
        </div>
      </UiCardContent>
    </UiCard>
  );
}
