"use client";

import * as React from "react";
import { Heart, ShoppingBag, Sparkles, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useLocale } from "next-intl";
import { toast } from "sonner";
import type { BranchCode, Locale, Product } from "@/types";
import { Link } from "@/i18n/navigation";
import { useStore } from "@/components/providers/app-providers";
import { formatPrice } from "@/lib/format";
import {
  UiBadge,
  UiButton,
  UiEmptyState,
  uiButtonVariants,
} from "@/components/ui";
import { ProductGrid, SectionHeader } from "@/components/shared";
import { smoothEase } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils/cn";

export function FavoritesView({
  allProducts,
  suggestedProducts,
}: {
  allProducts: Product[];
  suggestedProducts: Product[];
}) {
  const locale = useLocale() as Locale;
  const { favorites, toggleFavorite, addToCart, setCartDrawerOpen, isHydrated } =
    useStore();
  const [branchFilter, setBranchFilter] = React.useState<"all" | BranchCode>("all");

  const favoriteProducts = React.useMemo(() => {
    if (!isHydrated) return [];
    return allProducts.filter((p) => favorites.includes(p.id));
  }, [allProducts, favorites, isHydrated]);

  const filteredFavorites = React.useMemo(() => {
    if (branchFilter === "all") return favoriteProducts;
    return favoriteProducts.filter((p) => p.branchIds.includes(branchFilter));
  }, [favoriteProducts, branchFilter]);

  const totalValue = React.useMemo(
    () => filteredFavorites.reduce((sum, p) => sum + p.price, 0),
    [filteredFavorites]
  );

  const handleAddAllToCart = () => {
    const available = filteredFavorites.filter((p) => p.stockStatus !== "out_of_stock");
    if (available.length === 0) return;
    for (const product of available) {
      addToCart(product, 1);
    }
    toast.success(`تمت إضافة ${available.length} منتج من المفضلة إلى السلة`);
    setCartDrawerOpen(true);
  };

  const handleClearFavorites = () => {
    for (const product of favoriteProducts) {
      toggleFavorite(product.id);
    }
    toast.success("تم تفريغ قائمة المفضلة");
  };

  if (!isHydrated) {
    return <div className="h-72 animate-pulse rounded-3xl bg-surface-subtle" />;
  }

  return (
    <div className="space-y-12">
      {/* Editorial Favorites Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: smoothEase }}
        className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-6 sm:p-8 lg:p-10 shadow-sm"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 end-[-5%] h-64 w-64 rounded-full bg-brand-accent/12 blur-[90px]"
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-accent-soft text-brand-accent shadow-xs">
              <Heart className="h-7 w-7 fill-current" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-fg-primary">
                  قائمة المفضلة
                </h1>
                <UiBadge variant="accent">
                  {favoriteProducts.length} منتج محفوظ
                </UiBadge>
              </div>
              <p className="mt-1.5 text-sm text-fg-secondary max-w-xl leading-relaxed">
                احتفظ بمنتجاتك المفضلة من فرع السوق وفرع العطارة للعودة إليها وإضافتها للسلة في أي وقت بضغطة واحدة.
              </p>
            </div>
          </div>

          {favoriteProducts.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-xl border border-border bg-surface-subtle px-4 py-2 text-start">
                <p className="text-[11px] text-fg-muted">إجمالي المفضلة</p>
                <p className="text-base font-extrabold text-brand-primary">
                  {formatPrice(totalValue, locale)}
                </p>
              </div>
              <UiButton
                variant="primary"
                size="lg"
                onClick={handleAddAllToCart}
                className="rounded-xl"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>أضف الكل للسلة</span>
              </UiButton>
              <UiButton
                variant="ghost"
                size="md"
                onClick={handleClearFavorites}
                className="text-status-danger hover:bg-status-danger-soft/60 hover:text-status-danger"
              >
                <Trash2 className="h-4 w-4" />
                <span>مسح الكل</span>
              </UiButton>
            </div>
          )}
        </div>

        {/* Branch Filter Tabs inside Favorites */}
        {favoriteProducts.length > 0 && (
          <div className="relative mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-5">
            {(
              [
                { id: "all", label: `الكل (${favoriteProducts.length})` },
                {
                  id: "al-souq",
                  label: `فرع السوق (${
                    favoriteProducts.filter((p) => p.branchIds.includes("al-souq")).length
                  })`,
                },
                {
                  id: "al-atara",
                  label: `فرع العطارة (${
                    favoriteProducts.filter((p) => p.branchIds.includes("al-atara")).length
                  })`,
                },
              ] as const
            ).map((tab) => {
              const active = branchFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBranchFilter(tab.id)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer",
                    active
                      ? "bg-brand-primary text-brand-primary-fg shadow-xs"
                      : "border border-border bg-surface-subtle text-fg-secondary hover:text-fg-primary"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}
      </motion.div>

      {/* Favorites Grid or Empty State */}
      {favoriteProducts.length === 0 ? (
        <UiEmptyState
          icon={<Heart className="h-7 w-7 text-brand-accent" />}
          title="قائمة المفضلة فارغة حالياً"
          description="اضغط على أيقونة القلب على أي منتج يعجبك في فرع السوق أو فرع العطارة ليظهر هنا تلقائياً."
          action={
            <Link
              href="/shop"
              className={cn(
                uiButtonVariants({ variant: "primary", size: "lg" }),
                "rounded-xl"
              )}
            >
              تصفح المتجر الآن
            </Link>
          }
        />
      ) : filteredFavorites.length === 0 ? (
        <UiEmptyState
          icon={<Sparkles className="h-6 w-6" />}
          title="لا توجد منتجات مفضلة في هذا الفرع"
          description="جرّب عرض كل الفروع لمشاهدة باقي منتجاتك المحفوظة."
          action={
            <UiButton variant="outline" onClick={() => setBranchFilter("all")}>
              عرض كل المفضلة
            </UiButton>
          }
        />
      ) : (
        <ProductGrid products={filteredFavorites} columns={4} />
      )}

      {/* Recommended Picks */}
      <section className="pt-8 border-t border-border">
        <SectionHeader
          eyebrow="مختارات قد تعجبك"
          title="أكثر المنتجات تميزاً في سوق أبو بكر"
          actionLabel="تصفح كل المنتجات"
          actionHref="/shop"
          locale={locale}
          className="mb-8"
        />
        <ProductGrid products={suggestedProducts} columns={4} />
      </section>
    </div>
  );
}
