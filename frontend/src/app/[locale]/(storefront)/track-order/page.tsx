"use client";

import * as React from "react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  Package,
  Search,
  Truck,
  XCircle,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale, Order, OrderStatus } from "@/types";
import { orderService } from "@/services";
import { formatDateTime, formatPrice } from "@/lib/format";
import {
  UiButton,
  UiCard,
  UiCardContent,
  UiCardHeader,
  UiCardTitle,
  UiInput,
  UiSeparator,
  UiSkeleton,
} from "@/components/ui";
import { Breadcrumbs, OrderStatusBadge } from "@/components/shared";
import { cn } from "@/lib/utils/cn";

const PIPELINE_STEPS: OrderStatus[] = [
  "pending",
  "confirmed",
  "preparing",
  "out_for_delivery",
  "delivered",
];

function TrackOrderContent() {
  const locale = useLocale() as Locale;
  const t = useTranslations("trackOrder");
  const tBranch = useTranslations("branches");
  const tNav = useTranslations("nav");
  const searchParams = useSearchParams();

  const initialQuery = searchParams.get("order") ?? "ABS-2026-1001";
  const [query, setQuery] = React.useState(initialQuery);
  const [order, setOrder] = React.useState<Order | null>(null);
  const [notFound, setNotFound] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const sampleNumbers = ["ABS-2026-1001", "ABS-2026-1002", "ABS-2026-1003", "ABS-2026-1007"];

  const lookupOrder = React.useCallback(async (orderNo: string) => {
    if (!orderNo.trim()) return;
    setLoading(true);
    setNotFound(false);
    const found = await orderService.getOrderByNumber(orderNo);
    setOrder(found);
    setNotFound(!found);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    let active = true;
    orderService.getOrderByNumber(initialQuery).then((found) => {
      if (!active) return;
      setOrder(found);
      setNotFound(!found);
    });
    return () => {
      active = false;
    };
  }, [initialQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    lookupOrder(query);
  };

  const currentStepIndex = order ? PIPELINE_STEPS.indexOf(order.status) : -1;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Breadcrumbs
        locale={locale}
        items={[
          { label: tNav("home"), href: "/" },
          { label: t("title") },
        ]}
      />

      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-fg-primary">
          {t("title")}
        </h1>
        <p className="mt-1 text-sm text-fg-secondary">{t("subtitle")}</p>
      </div>

      {/* Explicit Demo Simulation Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-brand-accent/30 bg-brand-accent-soft/50 p-4 text-xs sm:text-sm text-fg-primary">
        <Info className="h-4 w-4 text-brand-accent shrink-0 mt-0.5" />
        <span>{t("demoBanner")}</span>
      </div>

      {/* Search Card */}
      <UiCard>
        <UiCardContent className="p-5 sm:p-6 space-y-4">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <UiInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("inputPlaceholder")}
              aria-label={t("inputLabel")}
              className="flex-1 font-mono"
            />
            <UiButton type="submit" variant="primary" size="md" isLoading={loading}>
              <Search className="h-4 w-4" />
              <span>{t("searchBtn")}</span>
            </UiButton>
          </form>

          <div className="flex flex-wrap items-center gap-2 text-xs text-fg-muted">
            <span>{t("sampleOrders")}</span>
            {sampleNumbers.map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => {
                  setQuery(num);
                  lookupOrder(num);
                }}
                className="rounded-full border border-border bg-surface-subtle px-2.5 py-1 font-mono font-semibold text-fg-primary hover:border-brand-primary hover:text-brand-primary transition-colors cursor-pointer"
              >
                {num}
              </button>
            ))}
          </div>
        </UiCardContent>
      </UiCard>

      {notFound && (
        <div className="rounded-2xl border border-status-danger/30 bg-status-danger-soft/60 p-5 text-sm font-medium text-status-danger">
          {t("notFound")}
        </div>
      )}

      {order && (
        <UiCard>
          <UiCardHeader className="flex-row flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-fg-muted">{t("inputLabel")}</p>
              <UiCardTitle className="font-mono text-xl text-brand-primary">
                {order.orderNumber}
              </UiCardTitle>
              <p className="mt-1 text-xs text-fg-muted">
                {formatDateTime(order.createdAt, locale)} • {tBranch(`${order.branchId}.name`)}
              </p>
            </div>
            <OrderStatusBadge status={order.status} />
          </UiCardHeader>

          <UiCardContent className="space-y-6">
            {/* Status Timeline */}
            {order.status === "cancelled" ? (
              <div className="flex items-center gap-3 rounded-xl border border-status-danger/30 bg-status-danger-soft/50 p-4 text-sm font-semibold text-status-danger">
                <XCircle className="h-5 w-5 shrink-0" />
                <span>
                  {locale === "ar"
                    ? order.estimatedDeliveryAr
                    : order.estimatedDeliveryEn}
                </span>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
                {PIPELINE_STEPS.map((step, idx) => {
                  const completed = idx <= currentStepIndex;
                  const current = idx === currentStepIndex;
                  const StepIcon =
                    step === "delivered"
                      ? CheckCircle2
                      : step === "out_for_delivery"
                      ? Truck
                      : step === "preparing"
                      ? Package
                      : Clock;
                  return (
                    <div
                      key={step}
                      className={cn(
                        "flex flex-col items-start sm:items-center gap-2 rounded-xl border p-3 sm:text-center transition-colors",
                        current
                          ? "border-brand-primary bg-brand-primary-soft/60"
                          : completed
                          ? "border-brand-primary/30 bg-surface-subtle/60"
                          : "border-border bg-surface opacity-60"
                      )}
                    >
                      <div
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-full",
                          completed
                            ? "bg-brand-primary text-brand-primary-fg"
                            : "bg-surface-muted text-fg-muted"
                        )}
                      >
                        <StepIcon className="h-4 w-4" />
                      </div>
                      <span className="text-xs font-bold text-fg-primary">
                        {t(`status.${step}`)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <UiSeparator />

            {/* Items & Delivery info */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-bold text-fg-primary mb-3">
                  {t("itemsTitle")}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {order.items.map((item) => (
                    <li key={item.productId} className="flex justify-between gap-3">
                      <span className="text-fg-secondary">
                        {locale === "ar" ? item.nameAr : item.nameEn} × {item.quantity}
                      </span>
                      <span className="font-bold text-fg-primary shrink-0">
                        {formatPrice(item.price * item.quantity, locale)}
                      </span>
                    </li>
                  ))}
                </ul>
                <UiSeparator className="my-3" />
                <div className="flex justify-between text-base font-extrabold text-brand-primary">
                  <span>{locale === "ar" ? "الإجمالي (عند الاستلام)" : "Total (COD)"}</span>
                  <span>{formatPrice(order.total, locale)}</span>
                </div>
              </div>

              <div className="rounded-xl bg-surface-subtle p-4 space-y-2 text-sm">
                <h3 className="font-bold text-fg-primary flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-brand-primary" />
                  {t("deliveryDetails")}
                </h3>
                <p className="font-semibold text-fg-primary">{order.customer.fullName}</p>
                <p className="text-fg-secondary" dir="ltr">
                  {order.customer.phone}
                </p>
                <p className="text-fg-secondary">
                  {order.customer.city} — {order.customer.area}
                </p>
                <p className="text-xs text-fg-muted">{order.customer.address}</p>
              </div>
            </div>
          </UiCardContent>
        </UiCard>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Suspense fallback={<UiSkeleton className="h-96 w-full rounded-3xl" />}>
        <TrackOrderContent />
      </Suspense>
    </div>
  );
}
