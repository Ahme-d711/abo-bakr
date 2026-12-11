"use client";

import * as React from "react";
import Image from "next/image";
import {
  ArrowLeftRight,
  Banknote,
  Check,
  CheckCircle2,
  Info,
  MapPin,
  Package,
  Scale,
  ShoppingBag,
  Star,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import type { Category, Locale, Product } from "@/types";
import { useStore } from "@/components/providers/app-providers";
import {
  calculateGramsFromPrice,
  calculatePriceFromGrams,
  formatWeightAr,
  formatWeightEn,
  parseBaseWeightGrams,
} from "@/lib/format/weight";
import { formatPrice } from "@/lib/format";
import { UiBadge, UiButton, UiInput, UiSeparator } from "@/components/ui";
import {
  AddToCartButton,
  FavoriteButton,
  ProductPrice,
  QuantitySelector,
} from "@/components/shared";
import { smoothEase } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils/cn";

const WEIGHT_PRESETS = [
  { grams: 50, label: "٥٠ جم" },
  { grams: 100, label: "١٠٠ جم" },
  { grams: 250, label: "ربع كيلو" },
  { grams: 500, label: "نصف كيلو" },
  { grams: 1000, label: "١ كجم" },
];

const BUDGET_PRESETS = [25, 50, 100, 150, 250];

export function ProductDetailView({
  product,
  category,
}: {
  product: Product;
  category: Category | null;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("product");
  const tBranch = useTranslations("branches");
  const { addToCart, setCartDrawerOpen } = useStore();

  const baseGrams = React.useMemo(() => parseBaseWeightGrams(product), [product]);
  const supportsCustomWeight = baseGrams !== null;

  const [selectedImage, setSelectedImage] = React.useState(product.image);
  const [orderMode, setOrderMode] = React.useState<"pack" | "custom">("pack");
  const [quantity, setQuantity] = React.useState(1);

  // Bidirectional custom weight <-> price state
  const initialGrams = baseGrams ?? 250;
  const [gramsInput, setGramsInput] = React.useState<string>(String(initialGrams));
  const [priceInput, setPriceInput] = React.useState<string>(String(product.price));
  const [justAddedCustom, setJustAddedCustom] = React.useState(false);

  const name = locale === "ar" ? product.nameAr : product.nameEn;
  const shortDesc = locale === "ar" ? product.shortDescAr : product.shortDescEn;
  const description = locale === "ar" ? product.descriptionAr : product.descriptionEn;
  const unit = locale === "ar" ? product.unitAr : product.unitEn;
  const origin = locale === "ar" ? product.originAr : product.originEn;
  const categoryName = category
    ? locale === "ar"
      ? category.nameAr
      : category.nameEn
    : null;

  const images = Array.from(new Set([product.image, ...product.gallery]));

  const numericGrams = Math.max(0, Number(gramsInput) || 0);
  const numericPrice = Math.max(0, Number(priceInput) || 0);
  const pricePerKg = baseGrams
    ? calculatePriceFromGrams(1000, product.price, baseGrams)
    : null;

  const handleGramsChange = (raw: string) => {
    setGramsInput(raw);
    if (!baseGrams) return;
    const g = Number(raw);
    if (!raw.trim() || Number.isNaN(g) || g <= 0) {
      setPriceInput("");
      return;
    }
    setPriceInput(String(calculatePriceFromGrams(g, product.price, baseGrams)));
  };

  const handlePriceChange = (raw: string) => {
    setPriceInput(raw);
    if (!baseGrams) return;
    const p = Number(raw);
    if (!raw.trim() || Number.isNaN(p) || p <= 0) {
      setGramsInput("");
      return;
    }
    setGramsInput(String(calculateGramsFromPrice(p, product.price, baseGrams)));
  };

  const handleAddCustomToCart = () => {
    if (!baseGrams || numericGrams < 10 || numericPrice < 1) {
      toast.error("يرجى إدخال وزن صحيح (١٠ جرام على الأقل) أو مبلغ صالح");
      return;
    }
    const finalGrams = Math.round(numericGrams);
    const finalPrice = Math.round(numericPrice);
    addToCart(product, 1, {
      grams: finalGrams,
      price: finalPrice,
      unitAr: formatWeightAr(finalGrams),
      unitEn: formatWeightEn(finalGrams),
    });
    setJustAddedCustom(true);
    toast.success(
      `تمت إضافة ${formatWeightAr(finalGrams)} (${formatPrice(finalPrice, locale)}) إلى السلة`
    );
    setCartDrawerOpen(true);
    window.setTimeout(() => setJustAddedCustom(false), 1200);
  };

  const isOutOfStock = product.stockStatus === "out_of_stock";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Gallery */}
      <div className="lg:col-span-6 space-y-4">
        <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-border bg-surface-subtle">
          <Image
            src={selectedImage}
            alt={name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute top-4 end-4 z-10">
            <FavoriteButton productId={product.id} size="md" />
          </div>
        </div>

        {images.length > 1 && (
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            {images.map((img) => (
              <button
                key={img}
                type="button"
                onClick={() => setSelectedImage(img)}
                className={cn(
                  "relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer",
                  selectedImage === img
                    ? "border-brand-primary ring-2 ring-brand-primary/20"
                    : "border-border opacity-75 hover:opacity-100"
                )}
              >
                <Image src={img} alt={name} fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info & Purchase Actions */}
      <div className="lg:col-span-6 flex flex-col">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {categoryName && <UiBadge variant="neutral">{categoryName}</UiBadge>}
          {product.branchIds.map((b) => (
            <UiBadge key={b} variant={b === "al-souq" ? "souq" : "atara"}>
              {tBranch(`${b}.name`)}
            </UiBadge>
          ))}
          <UiBadge
            variant={
              product.stockStatus === "in_stock"
                ? "success"
                : product.stockStatus === "low_stock"
                ? "warning"
                : "danger"
            }
          >
            {product.stockStatus === "in_stock"
              ? t("inStock")
              : product.stockStatus === "low_stock"
              ? t("lowStock")
              : t("outOfStock")}
          </UiBadge>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-fg-primary leading-tight">
          {name}
        </h1>

        <p className="mt-2.5 text-sm sm:text-base text-fg-secondary leading-relaxed">
          {shortDesc}
        </p>

        {/* Full Description positioned prominently near top */}
        <div className="mt-4 rounded-2xl border border-border/80 bg-surface-subtle/50 p-4">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-brand-accent mb-1.5">
            {t("description")}
          </h2>
          <p className="text-sm text-fg-secondary leading-relaxed">{description}</p>
        </div>

        {/* Demo Rating */}
        <div className="mt-4 flex items-center gap-2 text-sm text-fg-muted">
          <div className="flex items-center gap-1 text-brand-accent">
            <Star className="h-4 w-4 fill-current" />
            <span className="font-bold text-fg-primary">{product.demoRating.toFixed(1)}</span>
          </div>
          <span>
            ({product.demoReviewCount} {t("reviews")} • {t("demoRatingLabel")})
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
          <ProductPrice
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            locale={locale}
            size="lg"
          />
          {pricePerKg && (
            <span className="rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-bold text-fg-secondary">
              سعر الكيلو: {formatPrice(pricePerKg, locale)}
            </span>
          )}
        </div>

        <UiSeparator className="my-6" />

        {/* Purchase Mode Switcher (for weight-based products) */}
        {supportsCustomWeight && (
          <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-2xl border border-border bg-surface-subtle p-1.5">
            <button
              type="button"
              onClick={() => setOrderMode("pack")}
              className={cn(
                "flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer",
                orderMode === "pack"
                  ? "bg-surface text-brand-primary shadow-xs"
                  : "text-fg-secondary hover:text-fg-primary"
              )}
            >
              <Package className="h-4 w-4" />
              <span>بالعبوة ({unit})</span>
            </button>
            <button
              type="button"
              onClick={() => setOrderMode("custom")}
              className={cn(
                "flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer",
                orderMode === "custom"
                  ? "bg-surface text-brand-accent shadow-xs"
                  : "text-fg-secondary hover:text-fg-primary"
              )}
            >
              <Scale className="h-4 w-4" />
              <span>حسب الوزن أو السعر</span>
            </button>
          </div>
        )}

        <AnimatePresence mode="wait">
          {!supportsCustomWeight || orderMode === "pack" ? (
            <motion.div
              key="pack-mode"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: smoothEase }}
              className="flex flex-row items-center gap-3"
            >
              <QuantitySelector
                value={quantity}
                onChange={setQuantity}
                size="md"
                className="h-12 shrink-0 rounded-full"
              />
              <AddToCartButton
                product={product}
                quantity={quantity}
                openDrawerOnAdd
                size="lg"
                className="h-12 min-h-[48px] flex-1 rounded-full"
              />
            </motion.div>
          ) : (
            <motion.div
              key="custom-mode"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: smoothEase }}
              className="rounded-2xl border border-brand-primary/30 bg-surface p-5 space-y-5 shadow-xs"
            >
              {/* Quick Weight Presets */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-fg-muted">اختر وزناً سريعاً:</p>
                <div className="flex flex-wrap gap-2">
                  {WEIGHT_PRESETS.map((preset) => {
                    const active = numericGrams === preset.grams;
                    return (
                      <button
                        key={preset.grams}
                        type="button"
                        onClick={() => handleGramsChange(String(preset.grams))}
                        className={cn(
                          "rounded-full border px-3 py-1.5 text-xs font-bold transition-all cursor-pointer",
                          active
                            ? "border-brand-primary bg-brand-primary text-brand-primary-fg shadow-xs"
                            : "border-border bg-surface-subtle text-fg-primary hover:border-brand-primary/60"
                        )}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bidirectional Weight <-> Price Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-end gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="custom-grams"
                    className="block text-xs font-bold text-fg-primary"
                  >
                    أدخل الوزن بالجرام (جم)
                  </label>
                  <div className="relative">
                    <UiInput
                      id="custom-grams"
                      type="number"
                      min={10}
                      max={20000}
                      step={10}
                      value={gramsInput}
                      onChange={(e) => handleGramsChange(e.target.value)}
                      className="h-11 rounded-xl pe-12 font-bold tabular-nums"
                    />
                    <span className="pointer-events-none absolute top-1/2 end-3.5 -translate-y-1/2 text-xs font-bold text-fg-muted">
                      جم
                    </span>
                  </div>
                </div>

                <div className="hidden sm:flex h-11 w-9 items-center justify-center rounded-xl bg-surface-subtle text-brand-accent">
                  <ArrowLeftRight className="h-4 w-4" />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="custom-price"
                    className="block text-xs font-bold text-fg-primary"
                  >
                    أو أدخل المبلغ (ج.م)
                  </label>
                  <div className="relative">
                    <UiInput
                      id="custom-price"
                      type="number"
                      min={5}
                      max={10000}
                      step={5}
                      value={priceInput}
                      onChange={(e) => handlePriceChange(e.target.value)}
                      className="h-11 rounded-xl pe-12 font-bold tabular-nums"
                    />
                    <span className="pointer-events-none absolute top-1/2 end-3.5 -translate-y-1/2 text-xs font-bold text-fg-muted">
                      ج.م
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Budget Presets */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-fg-muted">أو اختر مبلغاً سريعاً:</p>
                <div className="flex flex-wrap gap-2">
                  {BUDGET_PRESETS.map((amount) => {
                    const active = numericPrice === amount;
                    return (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => handlePriceChange(String(amount))}
                        className={cn(
                          "rounded-full border px-3 py-1 text-xs font-bold transition-all cursor-pointer",
                          active
                            ? "border-brand-accent bg-brand-accent text-white shadow-xs"
                            : "border-border bg-surface-subtle text-fg-secondary hover:border-brand-accent/60 hover:text-fg-primary"
                        )}
                      >
                        بـ {amount} ج.م
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Calculation Summary & Add Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-brand-primary-soft/50 border border-brand-primary/20 p-3.5">
                <div className="text-xs sm:text-sm">
                  <p className="text-fg-muted">الكمية المحسوبة:</p>
                  <p className="font-extrabold text-fg-primary">
                    {numericGrams > 0 ? formatWeightAr(numericGrams) : "—"} •{" "}
                    <span className="text-brand-primary">
                      {numericPrice > 0 ? formatPrice(numericPrice, locale) : "—"}
                    </span>
                  </p>
                </div>

                <UiButton
                  type="button"
                  disabled={isOutOfStock || numericGrams < 10 || numericPrice < 1}
                  variant={justAddedCustom ? "accent" : "primary"}
                  size="lg"
                  onClick={handleAddCustomToCart}
                  className="rounded-full px-6"
                >
                  {justAddedCustom ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>تمت الإضافة</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>أضف للسلة</span>
                    </>
                  )}
                </UiButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* COD & Demo availability note */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-2.5 rounded-xl border border-brand-primary/20 bg-brand-primary-soft/40 p-3.5 text-xs font-medium text-fg-primary">
            <Banknote className="h-4 w-4 text-brand-primary shrink-0" />
            <span>{t("codEligible")}</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-border bg-surface-subtle p-3.5 text-xs text-fg-muted">
            <Info className="h-4 w-4 text-brand-accent shrink-0" />
            <span>{t("demoAvailability")}</span>
          </div>
        </div>

        {/* Metadata Table */}
        <div className="mt-6 rounded-2xl border border-border bg-surface p-5 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-fg-muted inline-flex items-center gap-2">
              <Package className="h-4 w-4" />
              {t("unit")}
            </span>
            <span className="font-semibold text-fg-primary">{unit}</span>
          </div>
          <UiSeparator />
          <div className="flex items-center justify-between">
            <span className="text-fg-muted inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              {t("sku")}
            </span>
            <span className="font-mono text-xs font-semibold text-fg-primary">
              {product.sku}
            </span>
          </div>
          {origin && (
            <>
              <UiSeparator />
              <div className="flex items-center justify-between">
                <span className="text-fg-muted inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {t("origin")}
                </span>
                <span className="font-semibold text-fg-primary">{origin}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
