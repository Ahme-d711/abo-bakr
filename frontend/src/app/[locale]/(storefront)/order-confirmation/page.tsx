"use client";

import * as React from "react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Banknote, CheckCircle2, Clock, PackageSearch, Store } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale, Order } from "@/types";
import { Link } from "@/i18n/navigation";
import { orderService } from "@/services";
import { formatPrice } from "@/lib/format";
import {
  UiBadge,
  UiCard,
  UiCardContent,
  UiEmptyState,
  UiSeparator,
  UiSkeleton,
  uiButtonVariants,
} from "@/components/ui";
import { cn } from "@/lib/utils/cn";

function OrderConfirmationContent() {
  const locale = useLocale() as Locale;
  const t = useTranslations("orderConfirmation");
  const tBranch = useTranslations("branches");
  const tCart = useTranslations("cart");
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order") ?? "";

  const [order, setOrder] = React.useState<Order | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let active = true;
    async function load() {
      if (!orderNumber) {
        setLoading(false);
        return;
      }
      const found = await orderService.getOrderByNumber(orderNumber);
      if (active) {
        setOrder(found);
        setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [orderNumber]);

  if (loading) {
    return <UiSkeleton className="h-96 w-full rounded-3xl" />;
  }

  if (!order) {
    return (
      <UiEmptyState
        title={t("notFoundTitle")}
        description={t("notFoundDesc")}
        action={
          <Link
            href="/shop"
            className={cn(uiButtonVariants({ variant: "primary", size: "md" }))}
          >
            {t("backToShop")}
          </Link>
        }
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-3xl border border-brand-primary/25 bg-surface p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-status-success-soft text-status-success">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <UiBadge variant="success" className="mb-3">
          {t("badge")}
        </UiBadge>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-fg-primary">
          {t("title")}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-fg-secondary max-w-lg mx-auto">
          {t("subtitle")}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 text-start">
          <div className="rounded-xl bg-surface-subtle p-4">
            <p className="text-xs text-fg-muted">{t("orderNumber")}</p>
            <p className="mt-1 font-mono text-sm font-extrabold text-brand-primary">
              {order.orderNumber}
            </p>
          </div>
          <div className="rounded-xl bg-surface-subtle p-4">
            <p className="text-xs text-fg-muted flex items-center gap-1">
              <Store className="h-3.5 w-3.5" />
              {t("branch")}
            </p>
            <p className="mt-1 text-sm font-bold text-fg-primary">
              {tBranch(`${order.branchId}.name`)}
            </p>
          </div>
          <div className="rounded-xl bg-surface-subtle p-4">
            <p className="text-xs text-fg-muted flex items-center gap-1">
              <Banknote className="h-3.5 w-3.5" />
              {t("paymentMethod")}
            </p>
            <p className="mt-1 text-sm font-bold text-fg-primary">{t("codValue")}</p>
          </div>
        </div>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-primary-soft px-4 py-1.5 text-xs font-semibold text-brand-primary">
          <Clock className="h-3.5 w-3.5" />
          <span>
            {t("estimatedDelivery")}:{" "}
            {locale === "ar" ? order.estimatedDeliveryAr : order.estimatedDeliveryEn}
          </span>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/track-order?order=${encodeURIComponent(order.orderNumber)}`}
            className={cn(uiButtonVariants({ variant: "primary", size: "lg" }))}
          >
            <PackageSearch className="h-4 w-4" />
            <span>{t("trackThisOrder")}</span>
          </Link>
          <Link
            href="/shop"
            className={cn(uiButtonVariants({ variant: "outline", size: "lg" }))}
          >
            {t("backToShop")}
          </Link>
        </div>
      </div>

      <UiCard>
        <UiCardContent className="p-6 space-y-4">
          <ul className="divide-y divide-border">
            {order.items.map((item) => (
              <li
                key={item.productId}
                className="flex items-center justify-between py-3 text-sm"
              >
                <div>
                  <p className="font-bold text-fg-primary">
                    {locale === "ar" ? item.nameAr : item.nameEn}
                  </p>
                  <p className="text-xs text-fg-muted">
                    {item.quantity} × {formatPrice(item.price, locale)}
                  </p>
                </div>
                <span className="font-bold text-brand-primary">
                  {formatPrice(item.price * item.quantity, locale)}
                </span>
              </li>
            ))}
          </ul>
          <UiSeparator />
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-fg-secondary">
              <span>{tCart("subtotal")}</span>
              <span>{formatPrice(order.subtotal, locale)}</span>
            </div>
            <div className="flex justify-between text-fg-secondary">
              <span>{tCart("deliveryFee")}</span>
              <span>
                {order.deliveryFee === 0
                  ? tCart("freeDelivery")
                  : formatPrice(order.deliveryFee, locale)}
              </span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-fg-primary pt-1">
              <span>{tCart("total")}</span>
              <span className="text-brand-primary">{formatPrice(order.total, locale)}</span>
            </div>
          </div>
        </UiCardContent>
      </UiCard>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Suspense fallback={<UiSkeleton className="h-96 w-full rounded-3xl" />}>
        <OrderConfirmationContent />
      </Suspense>
    </div>
  );
}
