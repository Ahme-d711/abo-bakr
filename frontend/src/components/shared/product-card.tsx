"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpLeft, Star } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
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

  // Subtle physical 3D tilt following cursor
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const smoothX = useSpring(px, { stiffness: 260, damping: 24 });
  const smoothY = useSpring(py, { stiffness: 260, damping: 24 });
  const rotateY = useTransform(smoothX, [0, 1], [-4, 4]);
  const rotateX = useTransform(smoothY, [0, 1], [4, -4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const name = locale === "ar" ? product.nameAr : product.nameEn;
  const unit = locale === "ar" ? product.unitAr : product.unitEn;
  const hasDiscount =
    typeof product.compareAtPrice === "number" && product.compareAtPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;

  return (
    <div style={{ perspective: "900px" }} className="h-full">
      <motion.article
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border bg-surface shadow-xs transition-[border-color,box-shadow] duration-300 hover:border-brand-primary/50 hover:shadow-[0_20px_42px_-16px_color-mix(in_srgb,var(--brand-primary)_38%,transparent)]",
          className
        )}
      >
        {/* Full-Bleed Edge-to-Edge Product Image (No Outer Frame Padding) */}
        <Link
          href={`/products/${product.slug}`}
          className="relative block aspect-[4/3.6] w-full overflow-hidden bg-surface-subtle"
        >
          <Image
            src={product.image}
            alt={name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />

          {/* Diagonal Glass Light Sweep across Photo on Hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -start-full z-10 w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 ease-out group-hover:start-[145%]"
          />

          {/* Soft bottom gradient on hover */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          {/* Corner Circular Quick-Details Arrow Reveal */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 end-3 z-10 flex h-9 w-9 translate-y-2 scale-90 items-center justify-center rounded-full bg-brand-accent text-white opacity-0 shadow-md transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
          >
            <ArrowUpLeft className="h-4 w-4" />
          </span>

          {/* Top Discount / Status Badges */}
          <div className="absolute top-3 start-3 flex flex-col gap-1.5 z-10">
            {hasDiscount && (
              <UiBadge variant="solidAccent" className="px-2.5 py-0.5 text-[11px] shadow-xs">
                {t("savePercent", { percent: discountPercent })}
              </UiBadge>
            )}
            {!hasDiscount && product.isBestSeller && (
              <UiBadge variant="solidPrimary" className="px-2.5 py-0.5 text-[11px] shadow-xs">
                {t("bestseller")}
              </UiBadge>
            )}
            {product.stockStatus === "low_stock" && (
              <UiBadge variant="warning" className="px-2.5 py-0.5 text-[11px] shadow-xs">
                {t("lowStock")}
              </UiBadge>
            )}
          </div>

          {/* Favorite Button */}
          <div className="absolute top-3 end-3 z-10">
            <FavoriteButton productId={product.id} size="sm" />
          </div>
        </Link>

        {/* Content Area */}
        <div className="flex flex-1 flex-col p-4 pt-3.5">
          {/* Top Meta Row: Branch Badges + Compact Rating */}
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 flex-wrap">
              {product.branchIds.map((b) => (
                <UiBadge
                  key={b}
                  variant={b === "al-souq" ? "souq" : "atara"}
                  className="text-[10px] px-2 py-0.5"
                >
                  {tBranch(`${b}.short`)}
                </UiBadge>
              ))}
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-surface-subtle px-2 py-0.5 text-[11px] font-bold text-fg-secondary shrink-0">
              <Star className="h-3 w-3 fill-brand-accent text-brand-accent" />
              <span>{product.demoRating.toFixed(1)}</span>
            </div>
          </div>

          {/* Product Title */}
          <Link href={`/products/${product.slug}`} className="group/title">
            <h3 className="line-clamp-2 text-sm sm:text-[15px] font-extrabold text-fg-primary leading-snug transition-colors group-hover/title:text-brand-primary min-h-[2.6em]">
              {name}
            </h3>
          </Link>

          {/* Unit Subtitle */}
          <p className="mt-1 text-xs font-medium text-fg-muted">{unit}</p>

          {/* Unified Bottom Price & Action Bar */}
          <div className="mt-auto pt-3.5">
            <div className="flex items-center justify-between gap-2.5 border-t border-border/80 pt-3.5">
              <ProductPrice
                price={product.price}
                compareAtPrice={product.compareAtPrice}
                locale={locale}
                size="md"
                className="flex-col items-start gap-0"
              />
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                className="shrink-0"
              >
                <AddToCartButton
                  product={product}
                  size="sm"
                  className="h-9 rounded-full px-4 text-xs font-extrabold shadow-xs"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
