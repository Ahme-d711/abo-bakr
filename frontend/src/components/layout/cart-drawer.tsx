"use client";

import Image from "next/image";
import { ShoppingBag, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/types";
import { Link } from "@/i18n/navigation";
import { useStore } from "@/components/providers/app-providers";
import { formatPrice } from "@/lib/format";
import { UiEmptyState, UiSeparator, UiSheet, uiButtonVariants } from "@/components/ui";
import { QuantitySelector } from "@/components/shared";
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

  return (
    <UiSheet
      open={isCartDrawerOpen}
      onOpenChange={setCartDrawerOpen}
      title={`${t("title")} (${cartCount})`}
      description={t("codNote")}
      side="end"
    >
      {cart.length === 0 ? (
        <UiEmptyState
          icon={<ShoppingBag className="h-6 w-6" />}
          title={t("emptyTitle")}
          description={t("emptyDesc")}
          action={
            <Link
              href="/shop"
              onClick={() => setCartDrawerOpen(false)}
              className={cn(uiButtonVariants({ variant: "primary", size: "md" }))}
            >
              {t("continueShopping")}
            </Link>
          }
        />
      ) : (
        <div className="flex h-full flex-col">
          <ul className="flex-1 space-y-3 overflow-y-auto pe-1">
            {cart.map((item) => {
              const name = locale === "ar" ? item.nameAr : item.nameEn;
              const unit = locale === "ar" ? item.unitAr : item.unitEn;
              return (
                <li
                  key={item.productId}
                  className="flex gap-3 rounded-xl border border-border bg-surface p-3"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => setCartDrawerOpen(false)}
                    className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-surface-subtle"
                  >
                    <Image
                      src={item.image}
                      alt={name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="line-clamp-1 text-sm font-bold text-fg-primary hover:text-brand-primary"
                        >
                          {name}
                        </Link>
                        <p className="text-xs text-fg-muted">{unit}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId)}
                        aria-label={t("remove")}
                        className="text-fg-muted hover:text-status-danger transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <QuantitySelector
                        value={item.quantity}
                        onChange={(qty) => updateCartQuantity(item.productId, qty)}
                        size="sm"
                      />
                      <span className="text-sm font-bold text-brand-primary">
                        {formatPrice(item.price * item.quantity, locale)}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 space-y-3 border-t border-border pt-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-fg-secondary">
                <span>{t("subtotal")}</span>
                <span className="font-semibold text-fg-primary">
                  {formatPrice(cartSubtotal, locale)}
                </span>
              </div>
              <div className="flex justify-between text-fg-secondary">
                <span>{t("deliveryFee")}</span>
                <span className="font-semibold text-fg-primary">
                  {deliveryFee === 0 ? t("freeDelivery") : formatPrice(deliveryFee, locale)}
                </span>
              </div>
            </div>
            <UiSeparator />
            <div className="flex justify-between text-base font-extrabold text-fg-primary">
              <span>{t("total")}</span>
              <span className="text-brand-primary">{formatPrice(cartTotal, locale)}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link
                href="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className={cn(uiButtonVariants({ variant: "outline", size: "md" }), "w-full")}
              >
                {t("title")}
              </Link>
              <Link
                href="/checkout"
                onClick={() => setCartDrawerOpen(false)}
                className={cn(uiButtonVariants({ variant: "primary", size: "md" }), "w-full")}
              >
                {locale === "ar" ? "إتمام الطلب" : "Checkout"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </UiSheet>
  );
}
