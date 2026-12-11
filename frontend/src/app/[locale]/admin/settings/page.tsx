"use client";

import { Banknote, Layers, Palette, ShieldAlert } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/types";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";
import {
  UiBadge,
  UiCard,
  UiCardContent,
  UiCardDescription,
  UiCardHeader,
  UiCardTitle,
  UiSeparator,
} from "@/components/ui";
import { ThemeSwitcher } from "@/components/shared";

export default function AdminSettingsPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("admin");

  return (
    <div className="space-y-6 max-w-4xl">
      <h2 className="text-xl font-extrabold text-fg-primary">{t("nav.settings")}</h2>

      {/* Appearance */}
      <UiCard>
        <UiCardHeader>
          <UiCardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-brand-primary" />
            <span>المظهر</span>
          </UiCardTitle>
          <UiCardDescription>
            اختر بين الوضع الفاتح والداكن والتلقائي مع حفظ التفضيل تلقائياً.
          </UiCardDescription>
        </UiCardHeader>
        <UiCardContent>
          <ThemeSwitcher variant="segmented" />
        </UiCardContent>
      </UiCard>

      {/* Commerce & COD Rules */}
      <UiCard>
        <UiCardHeader>
          <UiCardTitle className="flex items-center gap-2">
            <Banknote className="h-5 w-5 text-brand-primary" />
            <span>
              {locale === "ar" ? "إعدادات الدفع والتوصيل (تجريبي)" : "Payment & Delivery Rules (Demo)"}
            </span>
          </UiCardTitle>
        </UiCardHeader>
        <UiCardContent className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-fg-secondary">
              {locale === "ar" ? "طريقة الدفع المفعلة" : "Active Payment Method"}
            </span>
            <UiBadge variant="solidPrimary">
              {locale === "ar" ? "الدفع عند الاستلام فقط (COD)" : "Cash on Delivery Only (COD)"}
            </UiBadge>
          </div>
          <UiSeparator />
          <div className="flex items-center justify-between">
            <span className="text-fg-secondary">
              {locale === "ar" ? "رسوم التوصيل التقديرية" : "Estimated Delivery Fee"}
            </span>
            <span className="font-bold text-fg-primary">
              {formatPrice(siteConfig.deliveryFee, locale)}
            </span>
          </div>
          <UiSeparator />
          <div className="flex items-center justify-between">
            <span className="text-fg-secondary">
              {locale === "ar" ? "حد التوصيل المجاني" : "Free Delivery Threshold"}
            </span>
            <span className="font-bold text-brand-primary">
              {formatPrice(siteConfig.freeDeliveryThreshold, locale)}
            </span>
          </div>
        </UiCardContent>
      </UiCard>

      {/* Dexef ERP Integration Architecture Placeholder */}
      <UiCard className="border-brand-primary/30">
        <UiCardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <UiCardTitle className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-brand-primary" />
              <span>{t("dexefStatus")}</span>
            </UiCardTitle>
            <UiBadge variant="warning">{t("dexefPending")}</UiBadge>
          </div>
          <UiCardDescription>{t("dexefDesc")}</UiCardDescription>
        </UiCardHeader>
        <UiCardContent className="space-y-3 text-xs sm:text-sm text-fg-secondary">
          <div className="flex items-start gap-2.5 rounded-xl border border-border bg-surface-subtle p-4">
            <ShieldAlert className="h-4 w-4 text-brand-accent shrink-0 mt-0.5" />
            <p>
              {locale === "ar"
                ? "ملاحظة أمنية ومعمارية: يظل نظام Dexef ERP هو المصدر الرئيسي للمنتجات والأسعار والمخزون. سيتم تنفيذ الربط لاحقاً من جهة الخادم (NestJS + PostgreSQL + Prisma) ولن يتم إرسال أي مفاتيح اعتماد إلى المتصفح."
                : "Architecture & Security Note: Dexef ERP remains the commercial source of truth for products, pricing, and stock. Integration will be implemented server-side via NestJS + PostgreSQL + Prisma; no ERP credentials are ever exposed to the browser."}
            </p>
          </div>
        </UiCardContent>
      </UiCard>
    </div>
  );
}
