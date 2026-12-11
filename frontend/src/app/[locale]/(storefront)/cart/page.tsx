"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/types";
import { Link } from "@/i18n/navigation";
import { useStore } from "@/components/providers/app-providers";
import { formatPrice } from "@/lib/format";
import {
  UiButton,
  UiCard,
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

  return (
    <div className="relative bg-canvas">
      <HomeGridBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: tNav("home"), href: "/" },
            { label: t("title") },
          ]}
        />

        <PageHeroBadge
          icon={<ShoppingBag className="h-3.5 w-3.5 text-brand-accent" />}
          label="الدفع نقداً عند الاستلام"
          className="mb-4"
        />

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-fg-primary">
            {t("title")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">{t("subtitle")}</p>
        </div>
        {isHydrated && cart.length > 0 && (
          <UiButton variant="ghost" size="sm" onClick={clearCart} className="text-status-danger">
            <Trash2 className="h-4 w-4" />
            <span>{t("clearCart")}</span>
          </UiButton>
        )}
      </div>

      {!isHydrated ? (
        <div className="h-64 animate-pulse rounded-2xl bg-surface-subtle" />
      ) : cart.length === 0 ? (
        <UiEmptyState
          icon={<ShoppingBag className="h-7 w-7" />}
          title={t("emptyTitle")}
          description={t("emptyDesc")}
          action={
            <Link
              href="/shop"
              className={cn(uiButtonVariants({ variant: "primary", size: "lg" }))}
            >
              {t("continueShopping")}
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-semibold text-fg-muted">
              {t("itemsCount", { count: cartCount })}
            </p>
            {cart.map((item) => {
              const name = locale === "ar" ? item.nameAr : item.nameEn;
              const unit = locale === "ar" ? item.unitAr : item.unitEn;
              return (
                <UiCard key={item.productId} className="p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      href={`/products/${item.slug}`}
                      className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-subtle"
                    >
                      <Image
                        src={item.image}
                        alt={name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between gap-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link
                            href={`/products/${item.slug}`}
                            className="text-base font-bold text-fg-primary hover:text-brand-primary transition-colors"
                          >
                            {name}
                          </Link>
                          <p className="mt-0.5 text-xs text-fg-muted">
                            {unit} • {formatPrice(item.price, locale)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId)}
                          aria-label={t("remove")}
                          className="rounded-lg p-1.5 text-fg-muted hover:bg-status-danger-soft hover:text-status-danger transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <QuantitySelector
                          value={item.quantity}
                          onChange={(qty) => updateCartQuantity(item.productId, qty)}
                        />
                        <span className="text-base font-extrabold text-brand-primary">
                          {formatPrice(item.price * item.quantity, locale)}
                        </span>
                      </div>
                    </div>
                  </div>
                </UiCard>
              );
            })}

            <div className="pt-2">
              <Link
                href="/shop"
                className={cn(uiButtonVariants({ variant: "outline", size: "md" }))}
              >
                {t("continueShopping")}
              </Link>
            </div>
          </div>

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
                    "w-full"
                  )}
                >
                  <span>{t("proceedCheckout")}</span>
                  <ArrowIcon className="h-4 w-4" />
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
