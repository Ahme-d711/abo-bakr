"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { Locale, Promotion } from "@/types";
import { Link } from "@/i18n/navigation";
import { UiBadge, uiButtonVariants } from "@/components/ui";
import { smoothEase } from "./motion-primitives";
import { cn } from "@/lib/utils/cn";

export interface PromotionalBannerProps {
  promotion: Promotion;
  locale: Locale;
  className?: string;
}

export function PromotionalBanner({ promotion, locale, className }: PromotionalBannerProps) {
  const title = locale === "ar" ? promotion.titleAr : promotion.titleEn;
  const subtitle = locale === "ar" ? promotion.subtitleAr : promotion.subtitleEn;
  const badge = locale === "ar" ? promotion.badgeAr : promotion.badgeEn;
  const cta = locale === "ar" ? promotion.ctaAr : promotion.ctaEn;
  const discount = locale === "ar" ? promotion.discountLabelAr : promotion.discountLabelEn;
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: smoothEase }}
      className={cn(
        "group relative overflow-hidden rounded-[2rem] border border-border bg-brand-primary text-white min-h-[300px] sm:min-h-[340px] flex items-center shadow-md",
        className
      )}
    >
      <Image
        src={promotion.image}
        alt={title}
        fill
        sizes="100vw"
        className="object-cover transition-transform duration-1000 ease-out group-hover:scale-106"
      />
      <div
        className={cn(
          "absolute inset-0",
          locale === "ar"
            ? "bg-gradient-to-l from-[#061c10]/94 via-[#061c10]/76 to-[#061c10]/20"
            : "bg-gradient-to-r from-[#061c10]/94 via-[#061c10]/76 to-[#061c10]/20"
        )}
      />

      <div className="relative z-10 w-full max-w-xl p-7 sm:p-11 lg:p-14">
        <div className="flex items-center gap-2 flex-wrap mb-3.5">
          <UiBadge variant="solidAccent" className="px-3 py-1">
            {badge}
          </UiBadge>
          {discount && (
            <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
              {discount}
            </span>
          )}
        </div>
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight text-white">
          {title}
        </h3>
        <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed">
          {subtitle}
        </p>
        <div className="mt-7">
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block"
          >
            <Link
              href={promotion.href}
              className={cn(
                uiButtonVariants({ variant: "accent", size: "lg" }),
                "rounded-xl px-7 shadow-md"
              )}
            >
              <span>{cta}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
