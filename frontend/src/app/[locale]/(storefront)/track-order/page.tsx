"use client";

import * as React from "react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Banknote,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  Package,
  PackageSearch,
  Search,
  Sparkles,
  Truck,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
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
import {
  Breadcrumbs,
  HomeGridBackground,
  OrderStatusBadge,
} from "@/components/shared";
import { smoothEase } from "@/components/shared/motion-primitives";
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

  const sampleNumbers = [
    "ABS-2026-1001",
    "ABS-2026-1002",
    "ABS-2026-1003",
    "ABS-2026-1007",
  ];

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
  const progressPercent =
    currentStepIndex >= 0
      ? Math.round((currentStepIndex / (PIPELINE_STEPS.length - 1)) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <Breadcrumbs
        locale={locale}
        items={[
          { label: tNav("home"), href: "/" },
          { label: t("title") },
        ]}
      />

      {/* Kinetic Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: smoothEase }}
        className="space-y-3"
      >
        <div className="relative inline-flex overflow-hidden rounded-full p-[1.5px] shadow-xs">
          <span
            aria-hidden="true"
            className="animate-beam-spin absolute inset-[-120%] bg-[conic-gradient(from_0deg,transparent_0_230deg,var(--brand-accent)_300deg,var(--brand-primary)_360deg)]"
          />
          <span className="relative inline-flex items-center gap-2 rounded-full bg-surface px-4 py-1.5 text-xs font-extrabold text-fg-primary">
            <PackageSearch className="h-3.5 w-3.5 text-brand-accent" />
            <span>متابعة الطلب خطوة بخطوة</span>
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-fg-primary">
          {t("title")}
        </h1>
        <p className="text-sm sm:text-base text-fg-secondary max-w-2xl">
          {t("subtitle")}
        </p>
      </motion.div>

      {/* Demo Simulation Notice */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08, ease: smoothEase }}
        className="flex items-start gap-3 rounded-2xl border border-brand-accent/30 bg-brand-accent-soft/50 p-4 text-xs sm:text-sm text-fg-primary"
      >
        <Info className="h-4 w-4 text-brand-accent shrink-0 mt-0.5" />
        <span>{t("demoBanner")}</span>
      </motion.div>

      {/* Interactive Search Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.14, ease: smoothEase }}
      >
        <UiCard className="overflow-hidden border-border-default shadow-sm">
          <UiCardContent className="p-5 sm:p-6 space-y-4">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <UiInput
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("inputPlaceholder")}
                aria-label={t("inputLabel")}
                className="flex-1 h-12 rounded-xl font-mono text-sm"
              />
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                <UiButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={loading}
                  className="h-12 w-full sm:w-auto rounded-xl px-6"
                >
                  <Search className="h-4 w-4" />
                  <span>{t("searchBtn")}</span>
                </UiButton>
              </motion.div>
            </form>

            <div className="flex flex-wrap items-center gap-2 text-xs text-fg-muted">
              <span className="inline-flex items-center gap-1 font-semibold">
                <Sparkles className="h-3.5 w-3.5 text-brand-accent" />
                {t("sampleOrders")}
              </span>
              {sampleNumbers.map((num) => {
                const active = order?.orderNumber === num;
                return (
                  <motion.button
                    key={num}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      setQuery(num);
                      lookupOrder(num);
                    }}
                    className={cn(
                      "rounded-full border px-3 py-1 font-mono font-bold transition-colors cursor-pointer",
                      active
                        ? "border-brand-primary bg-brand-primary text-brand-primary-fg shadow-xs"
                        : "border-border bg-surface-subtle text-fg-primary hover:border-brand-primary hover:text-brand-primary"
                    )}
                  >
                    {num}
                  </motion.button>
                );
              })}
            </div>
          </UiCardContent>
        </UiCard>
      </motion.div>

      <AnimatePresence mode="wait">
        {notFound && (
          <motion.div
            key="not-found"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="rounded-2xl border border-status-danger/30 bg-status-danger-soft/60 p-5 text-sm font-semibold text-status-danger"
          >
            {t("notFound")}
          </motion.div>
        )}

        {order && (
          <motion.div
            key={order.orderNumber}
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: smoothEase }}
          >
            <UiCard className="overflow-hidden border-brand-primary/25 shadow-md">
              <UiCardHeader className="flex-row flex-wrap items-center justify-between gap-3 bg-surface-subtle/50 border-b border-border">
                <div>
                  <p className="text-xs text-fg-muted">{t("inputLabel")}</p>
                  <UiCardTitle className="font-mono text-2xl text-brand-primary">
                    {order.orderNumber}
                  </UiCardTitle>
                  <p className="mt-1 text-xs text-fg-muted">
                    {formatDateTime(order.createdAt, locale)} •{" "}
                    {tBranch(`${order.branchId}.name`)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <OrderStatusBadge status={order.status} />
                </div>
              </UiCardHeader>

              <UiCardContent className="p-6 space-y-7">
                {/* Animated Live Status Timeline */}
                {order.status === "cancelled" ? (
                  <div className="flex items-center gap-3 rounded-2xl border border-status-danger/30 bg-status-danger-soft/50 p-4 text-sm font-bold text-status-danger">
                    <XCircle className="h-5 w-5 shrink-0" />
                    <span>
                      {locale === "ar"
                        ? order.estimatedDeliveryAr
                        : order.estimatedDeliveryEn}
                    </span>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Animated Progress Bar */}
                    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(10, progressPercent)}%` }}
                        transition={{ duration: 0.75, ease: smoothEase }}
                        className="h-full rounded-full bg-gradient-to-l from-brand-primary via-brand-accent to-brand-primary"
                      />
                    </div>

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
                          <motion.div
                            key={step}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.35,
                              delay: idx * 0.06,
                              ease: smoothEase,
                            }}
                            className={cn(
                              "relative flex flex-col items-start sm:items-center gap-2 rounded-2xl border p-3.5 sm:text-center transition-all",
                              current
                                ? "border-brand-primary bg-brand-primary-soft/65 shadow-sm ring-1 ring-brand-primary/30"
                                : completed
                                ? "border-brand-primary/30 bg-surface-subtle/60"
                                : "border-border bg-surface opacity-55"
                            )}
                          >
                            {current && (
                              <span className="absolute top-2.5 end-2.5 flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-accent opacity-75" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-accent" />
                              </span>
                            )}
                            <div
                              className={cn(
                                "flex h-9 w-9 items-center justify-center rounded-xl transition-transform",
                                current && "scale-110",
                                completed
                                  ? "bg-brand-primary text-brand-primary-fg shadow-xs"
                                  : "bg-surface-muted text-fg-muted"
                              )}
                            >
                              <StepIcon className="h-4 w-4" />
                            </div>
                            <span className="text-xs font-extrabold text-fg-primary">
                              {t(`status.${step}`)}
                            </span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <UiSeparator />

                {/* Items & Delivery Details */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="space-y-3">
                    <h3 className="text-sm font-extrabold text-fg-primary">
                      {t("itemsTitle")}
                    </h3>
                    <ul className="space-y-2.5 text-sm">
                      {order.items.map((item) => (
                        <li
                          key={item.productId}
                          className="flex justify-between gap-3 rounded-xl bg-surface-subtle/60 px-3.5 py-2.5"
                        >
                          <span className="text-fg-secondary font-medium">
                            {locale === "ar" ? item.nameAr : item.nameEn} ×{" "}
                            {item.quantity}
                          </span>
                          <span className="font-bold text-fg-primary shrink-0">
                            {formatPrice(item.price * item.quantity, locale)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between rounded-xl border border-brand-primary/25 bg-brand-primary-soft/45 px-4 py-3 text-base font-extrabold text-brand-primary">
                      <span className="inline-flex items-center gap-2 text-sm">
                        <Banknote className="h-4 w-4" />
                        الإجمالي (عند الاستلام)
                      </span>
                      <span>{formatPrice(order.total, locale)}</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border bg-surface-subtle/70 p-5 space-y-2.5 text-sm">
                    <h3 className="font-extrabold text-fg-primary flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-brand-accent" />
                      {t("deliveryDetails")}
                    </h3>
                    <p className="font-bold text-fg-primary">
                      {order.customer.fullName}
                    </p>
                    <p className="text-fg-secondary font-mono" dir="ltr">
                      {order.customer.phone}
                    </p>
                    <p className="text-fg-secondary">
                      {order.customer.city} — {order.customer.area}
                    </p>
                    <p className="text-xs text-fg-muted leading-relaxed">
                      {order.customer.address}
                    </p>
                  </div>
                </div>
              </UiCardContent>
            </UiCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <div className="relative bg-canvas">
      <HomeGridBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Suspense fallback={<UiSkeleton className="h-96 w-full rounded-3xl" />}>
          <TrackOrderContent />
        </Suspense>
      </div>
    </div>
  );
}
