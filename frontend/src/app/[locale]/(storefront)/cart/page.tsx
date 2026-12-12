"use client";

import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/types";
import { Link } from "@/i18n/navigation";
import { useStore } from "@/components/providers/app-providers";
import { formatPrice } from "@/lib/format";
import {
  UiBadge,
  UiButton,
  UiEmptyState,
  uiButtonVariants,
} from "@/components/ui";
import {
  Breadcrumbs,
  CartSummary,
  HomeGridBackground,
  PageHeroBadge,
  QuantitySelector,
} from "@/components/shared";
import { smoothEase } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils/cn";

export default function CartPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("cart");
  const tNav = useTranslations("nav");
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;

  const {
    cart,
    cartCount,
    cartSubtotal,
    deliveryFee,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    isHydrated,
  } = useStore();

  const steps = [
    { num: 1, label: "سلة التسوق", active: true, done: false },
    { num: 2, label: "بيانات التوصيل", active: false, done: false },
    { num: 3, label: "تأكيد الطلب", active: false, done: false },
  ];

  return (
    <div className="relative bg-canvas overflow-x-clip">
      <HomeGridBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: tNav("home"), href: "/" },
            { label: t("title") },
          ]}
        />

        {/* Header + 3-Step Purchase Flow Indicator */}
        <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <PageHeroBadge
              icon={<ShoppingBag className="h-3.5 w-3.5 text-brand-accent" />}
              label="الدفع نقداً عند الاستلام"
              className="mb-4"
            />
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-fg-primary">
                {t("title")}
              </h1>
              {isHydrated && cartCount > 0 && (
                <UiBadge variant="accent" className="px-3 py-1 text-xs">
                  {t("itemsCount", { count: cartCount })}
                </UiBadge>
              )}
            </div>
            <p className="mt-1.5 text-sm sm:text-base text-fg-secondary">
              {t("subtitle")}
            </p>
          </div>

          {/* 3-Step Flow Stepper */}
          <div className="w-full lg:w-auto flex items-center justify-between sm:justify-start gap-1.5 sm:gap-3 rounded-2xl border border-border bg-surface/90 px-3 py-2.5 sm:p-2.5 shadow-xs backdrop-blur-sm">
            {steps.map((step, idx) => (
              <div
                key={step.num}
                className={cn(
                  "flex items-center gap-1.5 sm:gap-2",
                  idx < steps.length - 1 && "flex-1 sm:flex-none"
                )}
              >
                <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 shrink-0">
                  <span
                    className={cn(
                      "flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full text-[11px] sm:text-xs font-extrabold",
                      step.done
                        ? "bg-status-success text-white"
                        : step.active
                        ? "bg-brand-primary text-brand-primary-fg shadow-xs"
                        : "bg-surface-muted text-fg-muted"
                    )}
                  >
                    {step.done ? <Check className="h-3.5 w-3.5" /> : step.num}
                  </span>
                  <span
                    className={cn(
                      "text-[11px] sm:text-xs font-bold whitespace-nowrap",
                      step.active ? "text-fg-primary" : "text-fg-muted"
                    )}
                  >
                    {step.label}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <span className="h-px flex-1 min-w-3 sm:w-6 sm:flex-none bg-border-default" />
                )}
              </div>
            ))}
          </div>
        </div>

        {!isHydrated ? (
          <div className="h-64 animate-pulse rounded-3xl bg-surface-subtle" />
        ) : cart.length === 0 ? (
          <UiEmptyState
            icon={<ShoppingBag className="h-7 w-7" />}
            title={t("emptyTitle")}
            description={t("emptyDesc")}
            action={
              <Link
                href="/shop"
                className={cn(
                  uiButtonVariants({ variant: "primary", size: "lg" }),
                  "rounded-full px-8"
                )}
              >
                {t("continueShopping")}
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Cart Items Column */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-border bg-surface/85 px-4 py-3 text-xs backdrop-blur-sm">
                <span className="font-bold text-fg-secondary">
                  المنتجات المختارة ({cartCount})
                </span>
                <UiButton
                  variant="ghost"
                  size="xs"
                  onClick={clearCart}
                  className="text-status-danger hover:bg-status-danger-soft/60 hover:text-status-danger"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{t("clearCart")}</span>
                </UiButton>
              </div>

              <AnimatePresence initial={false}>
                {cart.map((item) => {
                  const name = locale === "ar" ? item.nameAr : item.nameEn;
                  const unit = locale === "ar" ? item.unitAr : item.unitEn;
                  return (
                    <motion.div
                      key={item.productId}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -32, scale: 0.96 }}
                      transition={{ duration: 0.28, ease: smoothEase }}
                      className="group rounded-3xl border border-border bg-surface p-4 sm:p-5 shadow-xs transition-all duration-300 hover:border-brand-primary/40 hover:shadow-md"
                    >
                      <div className="flex flex-col gap-3.5">
                        <div className="flex items-start gap-3.5 sm:gap-4">
                          <Link
                            href={`/products/${item.slug}`}
                            className="relative h-20 w-20 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl bg-surface-subtle"
                          >
                            <Image
                              src={item.image}
                              alt={name}
                              fill
                              sizes="(max-width: 640px) 80px, 112px"
                              className="object-cover transition-transform duration-500 group-hover:scale-108"
                            />
                          </Link>

                          <div className="flex flex-1 flex-col justify-between gap-2 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <Link
                                  href={`/products/${item.slug}`}
                                  className="text-sm sm:text-lg font-extrabold text-fg-primary hover:text-brand-primary transition-colors line-clamp-2"
                                >
                                  {name}
                                </Link>
                                <div className="mt-1.5 flex flex-wrap items-center gap-1.5 sm:gap-2">
                                  <UiBadge variant="neutral" className="text-[11px]">
                                    {unit}
                                  </UiBadge>
                                  <span className="text-[11px] sm:text-xs text-fg-muted">
                                    {formatPrice(item.price, locale)}
                                  </span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.productId)}
                                aria-label={t("remove")}
                                className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl text-fg-muted hover:bg-status-danger-soft hover:text-status-danger transition-colors cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3 border-t border-border/70 pt-3">
                          <QuantitySelector
                            value={item.quantity}
                            onChange={(qty) => updateCartQuantity(item.productId, qty)}
                            className="rounded-full"
                          />
                          <div className="text-end">
                            <p className="text-[11px] text-fg-muted">الإجمالي</p>
                            <span className="text-base sm:text-lg font-black text-brand-primary tabular-nums">
                              {formatPrice(item.price * item.quantity, locale)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              <div className="pt-2">
                <Link
                  href="/shop"
                  className={cn(
                    uiButtonVariants({ variant: "outline", size: "md" }),
                    "rounded-full px-6"
                  )}
                >
                  {t("continueShopping")}
                </Link>
              </div>
            </div>

            {/* Sticky Summary Column */}
            <div className="lg:col-span-4">
              <CartSummary
                subtotal={cartSubtotal}
                deliveryFee={deliveryFee}
                total={cartTotal}
                action={
                  <Link
                    href="/checkout"
                    className={cn(
                      uiButtonVariants({ variant: "primary", size: "lg" }),
                      "w-full rounded-full group/go"
                    )}
                  >
                    <span>{t("proceedCheckout")}</span>
                    <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover/go:-translate-x-1" />
                  </Link>
                }
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
