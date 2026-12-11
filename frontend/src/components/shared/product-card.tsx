"use client";

import Image from "next/image";
import { Eye, Star } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale, Product } from "@/types";
import { Link } from "@/i18n/navigation";
import { UiBadge } from "@/components/ui";
import { ProductPrice } from "./product-price";
import { FavoriteButton } from "./favorite-button";
import { AddToCartButton } from "./add-to-cart-button";
import { cn } from "@/lib/utils/cn";

export interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("product");
  const tBranch = useTranslations("branches");

  const name = locale === "ar" ? product.nameAr : product.nameEn;
  const unit = locale === "ar" ? product.unitAr : product.unitEn;
  const hasDiscount =
    typeof product.compareAtPrice === "number" && product.compareAtPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-border bg-surface shadow-xs transition-all duration-300 hover:border-brand-primary/40 hover:shadow-md",
        className
      )}
    >
      {/* Image area with rising Quick View glass pill */}
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3.8] w-full overflow-hidden bg-surface-subtle"
      >
        <Image
          src={product.image}
          alt={name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />

        {/* Subtle bottom scrim on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Rising Quick View Pill */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex justify-center translate-y-3 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/92 px-3.5 py-1.5 text-xs font-bold text-fg-primary shadow-sm backdrop-blur-md">
            <Eye className="h-3.5 w-3.5 text-brand-primary" />
            <span>{t("quickView")}</span>
          </span>
        </div>

        {/* Top badges */}
        <div className="absolute top-3 start-3 flex flex-col gap-1.5 z-10">
          {hasDiscount && (
            <UiBadge variant="solidAccent" className="shadow-xs">
              {t("savePercent", { percent: discountPercent })}
            </UiBadge>
          )}
          {!hasDiscount && product.isBestSeller && (
            <UiBadge variant="solidPrimary" className="shadow-xs">
              {t("bestseller")}
            </UiBadge>
          )}
          {product.stockStatus === "low_stock" && (
            <UiBadge variant="warning" className="shadow-xs">
              {t("lowStock")}
            </UiBadge>
          )}
        </div>

        {/* Favorite action */}
        <div className="absolute top-3 end-3 z-10">
          <FavoriteButton productId={product.id} size="sm" />
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Branch pills & unit */}
        <div className="mb-2.5 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1 flex-wrap">
            {product.branchIds.map((b) => (
              <UiBadge
                key={b}
                variant={b === "al-souq" ? "souq" : "atara"}
                className="text-[11px] px-2 py-0.5"
              >
                {tBranch(`${b}.short`)}
              </UiBadge>
            ))}
          </div>
          <span className="rounded-md bg-surface-subtle px-2 py-0.5 text-[11px] font-medium text-fg-muted shrink-0">
            {unit}
          </span>
        </div>

        {/* Title */}
        <Link href={`/products/${product.slug}`} className="group/title">
          <h3 className="line-clamp-2 text-sm sm:text-[15px] font-bold text-fg-primary leading-snug group-hover/title:text-brand-primary transition-colors min-h-[2.6em]">
            {name}
          </h3>
        </Link>

        {/* Demo rating */}
        <div className="mt-2 flex items-center gap-1.5 text-xs text-fg-muted">
          <Star className="h-3.5 w-3.5 fill-brand-accent text-brand-accent" />
          <span className="font-bold text-fg-secondary">{product.demoRating.toFixed(1)}</span>
          <span>({product.demoReviewCount})</span>
        </div>

        {/* Price + Add to cart */}
        <div className="mt-auto pt-4 flex flex-col gap-3">
          <ProductPrice
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            locale={locale}
            size="md"
          />
          <AddToCartButton
            product={product}
            className="w-full rounded-xl"
            size="md"
          />
        </div>
      </div>

      {/* Signature center-out expanding bottom accent line */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-center scale-x-0 bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary transition-transform duration-300 ease-out group-hover:scale-x-100"
      />
    </article>
  );
}
