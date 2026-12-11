"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Category, Locale } from "@/types";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface CategoryCardProps {
  category: Category;
  locale: Locale;
  hideDescriptionOnMobile?: boolean;
  className?: string;
}

export function CategoryCard({
  category,
  locale,
  hideDescriptionOnMobile = false,
  className,
}: CategoryCardProps) {
  const name = locale === "ar" ? category.nameAr : category.nameEn;
  const desc = locale === "ar" ? category.descriptionAr : category.descriptionEn;
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <Link
      href={`/categories/${category.slug}`}
      className={cn(
        "group relative flex h-full min-h-[250px] sm:min-h-[270px] flex-col justify-end overflow-hidden rounded-3xl border border-border bg-surface-subtle shadow-xs transition-shadow duration-300 hover:shadow-lg",
        className
      )}
    >
      {/* Full-bleed editorial image with slow cinematic zoom */}
      <Image
        src={category.image}
        alt={name}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      {/* Deep botanical gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#07180e]/92 via-[#07180e]/40 to-transparent transition-all duration-300 group-hover:from-[#07180e]/96 group-hover:via-[#07180e]/55" />

      {/* Signature Inner Gallery Frame Reveal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-10 rounded-2xl border border-white/0 transition-all duration-300 ease-out group-hover:inset-2.5 group-hover:border-white/45"
      />

      {/* Top count pill */}
      <span className="absolute top-4 start-4 z-10 inline-flex items-center rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-brand-accent group-hover:border-brand-accent">
        {category.productCount} {locale === "ar" ? "منتج" : "items"}
      </span>

      {/* Bottom editorial content with upward reveal */}
      <div className="relative z-10 p-5 text-white transition-transform duration-300 ease-out group-hover:-translate-y-1">
        <h3 className="text-base sm:text-lg font-extrabold leading-snug text-white">
          {name}
        </h3>
        <p
          className={cn(
            "mt-1 line-clamp-2 text-xs text-white/80 leading-relaxed",
            hideDescriptionOnMobile && "hidden sm:block"
          )}
        >
          {desc}
        </p>
        <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-brand-accent transition-all duration-300 group-hover:gap-3">
          <span>{locale === "ar" ? "تصفح القسم" : "Explore aisle"}</span>
          <ArrowIcon className="h-3.5 w-3.5" />
        </div>
      </div>
    </Link>
  );
}
