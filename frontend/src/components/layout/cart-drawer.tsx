"use client";

import Image from "next/image";
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  ShoppingBag,
  Trash2,
  Truck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/types";
import { Link } from "@/i18n/navigation";
import { useStore } from "@/components/providers/app-providers";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/config/site";
import {
  UiBadge,
  UiEmptyState,
  UiSeparator,
  UiSheet,
  uiButtonVariants,
} from "@/components/ui";
import { QuantitySelector } from "@/components/shared";
import { smoothEase } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils/cn";

export function CartDrawer() {
  const locale = useLocale() as Locale;
  const t = useTranslations("cart");
  const {
    cart,
    cartCount,
    cartSubtotal,
    deliveryFee,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    isCartDrawerOpen,
    setCartDrawerOpen,
  } = useStore();

  const remainingForFree = Math.max(0, siteConfig.freeDeliveryThreshold - cartSubtotal);
  const progress = Math.min(
    100,
    Math.round((cartSubtotal / siteConfig.freeDeliveryThreshold) * 100)
  );

  return (
    <UiSheet
      open={isCartDrawerOpen}
      onOpenChange={setCartDrawerOpen}
      title={`${t("title")} (${cartCount})`}
      description={t("codNote")}
      side="end"
      className="w-[min(94vw,450px)]"
    >
      {cart.length === 0 ? (
        <div className="flex h-full items-center justify-center py-8">
          <UiEmptyState
            icon={<ShoppingBag className="h-7 w-7" />}
            title={t("emptyTitle")}
            description={t("emptyDesc")}
            action={
              <Link
                href="/shop"
                onClick={() => setCartDrawerOpen(false)}
                className={cn(
                  uiButtonVariants({ variant: "primary", size: "lg" }),
                  "rounded-full px-7"
                )}
              >
                {t("continueShopping")}
              </Link>
            }
          />
        </div>
      ) : (
        <div className="flex h-full flex-col gap-4">
          {/* Animated Free Delivery Progress Pill */}
          <div className="rounded-2xl border border-brand-primary/20 bg-brand-primary-soft/45 p-3.5 space-y-2.5">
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

          {/* Animated Cart Items List */}
          <ul className="flex-1 space-y-3 overflow-y-auto pe-1">
            <AnimatePresence initial={false}>
              {cart.map((item) => {
                const name = locale === "ar" ? item.nameAr : item.nameEn;
                const unit = locale === "ar" ? item.unitAr : item.unitEn;
                return (
                  <motion.li
                    key={item.productId}
                    layout
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -30, scale: 0.95 }}
                    transition={{ duration: 0.25, ease: smoothEase }}
                    className="group flex gap-3.5 rounded-2xl border border-border bg-surface p-3 shadow-xs transition-colors hover:border-brand-primary/35"
                  >
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={() => setCartDrawerOpen(false)}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-surface-subtle"
                    >
                      <Image
                        src={item.image}
                        alt={name}
                        fill
                        sizes="80px"
                        className="object-cover transition-transform duration-500 group-hover:scale-108"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={() => setCartDrawerOpen(false)}
                            className="line-clamp-1 text-sm font-extrabold text-fg-primary hover:text-brand-primary transition-colors"
                          >
                            {name}
                          </Link>
                          <div className="mt-1 flex items-center gap-1.5">
                            <UiBadge variant="neutral" className="text-[10px] px-2 py-0">
                              {unit}
                            </UiBadge>
                            <span className="text-[11px] text-fg-muted">
                              {formatPrice(item.price, locale)}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId)}
                          aria-label={t("remove")}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-fg-muted hover:bg-status-danger-soft hover:text-status-danger transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <QuantitySelector
                          value={item.quantity}
                          onChange={(qty) => updateCartQuantity(item.productId, qty)}
                          size="sm"
                          className="rounded-full"
                        />
                        <span className="text-sm font-extrabold text-brand-primary tabular-nums">
                          {formatPrice(item.price * item.quantity, locale)}
                        </span>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>

          {/* Elevated Sticky Checkout Footer */}
          <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm space-y-3">
            <div className="space-y-1.5 text-xs sm:text-sm">
              <div className="flex justify-between text-fg-secondary">
                <span>{t("subtotal")}</span>
                <span className="font-bold text-fg-primary tabular-nums">
                  {formatPrice(cartSubtotal, locale)}
                </span>
              </div>
              <div className="flex justify-between text-fg-secondary">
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

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-fg-muted">{t("total")}</p>
                <p className="text-lg font-black text-brand-primary tabular-nums">
                  {formatPrice(cartTotal, locale)}
                </p>
              </div>
              <UiBadge variant="primary" className="gap-1 py-1 px-2.5 text-[11px]">
                <Banknote className="h-3.5 w-3.5" />
                <span>الدفع عند الاستلام</span>
              </UiBadge>
            </div>

            <div className="grid grid-cols-1 gap-2 pt-1">
              <Link
                href="/checkout"
                onClick={() => setCartDrawerOpen(false)}
                className={cn(
                  uiButtonVariants({ variant: "primary", size: "lg" }),
                  "w-full rounded-full group/checkout"
                )}
              >
                <span>إتمام الطلب الآن</span>
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover/checkout:-translate-x-1" />
              </Link>
              <Link
                href="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className={cn(
                  uiButtonVariants({ variant: "outline", size: "md" }),
                  "w-full rounded-full"
                )}
              >
                عرض السلة كاملة
              </Link>
            </div>
          </div>
        </div>
      )}
    </UiSheet>
  );
}
