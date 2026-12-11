"use client";

import Image from "next/image";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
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
  const ArrowIcon = locale === "ar" ? ArrowUpLeft : ArrowUpRight;

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      className="h-full"
    >
      <Link
        href={`/categories/${category.slug}`}
        className={cn(
          "group relative flex h-full min-h-[250px] sm:min-h-[280px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border-default bg-surface-subtle shadow-sm transition-all duration-500 hover:border-brand-accent/60 hover:shadow-[0_20px_44px_-16px_color-mix(in_srgb,var(--brand-accent)_40%,transparent)]",
          className
        )}
      >
        {/* Full-Bleed Image with Smooth Cinematic Zoom + Gentle Tilt */}
        <Image
          src={category.image}
          alt={name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-112 group-hover:rotate-[1.25deg]"
        />

        {/* Bottom Scrim: keeps the text readable while the rest of the image stays clear */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05140b]/90 via-[#05140b]/60 via-30% to-transparent to-65%" />

        {/* Unique Expanding Inner Gallery Frame + Warm Aurora Rise (No Diagonal White Sweep) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 z-10 rounded-[1.35rem] border border-white/0 transition-all duration-500 ease-out group-hover:inset-2.5 group-hover:border-white/35"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28 bg-gradient-to-t from-brand-accent/35 via-brand-primary/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Top Row: Floating Item Count Pill */}
        <div className="relative z-10 flex items-center justify-between p-3 sm:p-3.5">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[10px] sm:text-[11px] font-extrabold text-white backdrop-blur-md transition-all duration-300 group-hover:border-brand-accent group-hover:bg-brand-accent">
            {category.productCount} {locale === "ar" ? "منتج" : "items"}
          </span>
        </div>

        {/* Bottom Content: sits directly on the image */}
        <div className="relative z-10 p-3.5 sm:p-4">
          <div className="flex items-end justify-between gap-2.5 text-white [text-shadow:0_1px_8px_rgb(0_0_0/0.6)] transition-transform duration-300 ease-out group-hover:-translate-y-1">
            <div className="min-w-0 flex-1">
              <h3 className="text-sm sm:text-base font-extrabold leading-snug text-white truncate">
                {name}
              </h3>
              <p
                className={cn(
                  "mt-1 line-clamp-2 text-[11px] sm:text-xs text-white/90 leading-relaxed",
                  hideDescriptionOnMobile && "hidden sm:block"
                )}
              >
                {desc}
              </p>
            </div>

            {/* Interactive Corner Arrow Orb (hidden on mobile to give the title room) */}
            <span className="hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/12 text-white transition-all duration-300 ease-out group-hover:scale-110 group-hover:border-brand-accent group-hover:bg-brand-accent group-hover:text-white group-hover:-rotate-12">
              <ArrowIcon className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
