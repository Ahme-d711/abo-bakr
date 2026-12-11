"use client";

import * as React from "react";
import Image from "next/image";
import { Banknote, CheckCircle2, Info, MapPin, Package, Star } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Category, Locale, Product } from "@/types";
import { UiBadge, UiSeparator } from "@/components/ui";
import {
  AddToCartButton,
  FavoriteButton,
  ProductPrice,
  QuantitySelector,
} from "@/components/shared";
import { cn } from "@/lib/utils/cn";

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

  const [selectedImage, setSelectedImage] = React.useState(product.image);
  const [quantity, setQuantity] = React.useState(1);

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

        <div className="mt-5">
          <ProductPrice
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            locale={locale}
            size="lg"
          />
        </div>

        <UiSeparator className="my-6" />

        {/* Quantity + Add to Cart */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <QuantitySelector value={quantity} onChange={setQuantity} size="md" />
          <AddToCartButton
            product={product}
            quantity={quantity}
            openDrawerOnAdd
            size="lg"
            className="flex-1"
          />
        </div>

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

        {/* Full Description */}
        <div className="mt-6">
          <h2 className="text-base font-bold text-fg-primary mb-2">{t("description")}</h2>
          <p className="text-sm text-fg-secondary leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
}
