"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/types";
import { Link } from "@/i18n/navigation";
import { uiButtonVariants } from "@/components/ui";
import { Reveal, smoothEase } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils/cn";

export function BrandStorySection() {
  const locale = useLocale() as Locale;
  const t = useTranslations("home");
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[2.25rem] border border-border bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 shadow-sm">
        {/* Layered Editorial Imagery */}
        <Reveal direction="up" className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-md">
            <Image
              src="/images/about/brand-story-market.jpg"
              alt={t("storyTitle")}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          {/* Overlapping Heritage Spice Accent Inset */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2, ease: smoothEase }}
            className="hidden sm:block absolute -bottom-5 -end-5 h-32 w-40 overflow-hidden rounded-2xl border-4 border-surface shadow-lg"
          >
            <Image
              src="/images/branches/al-atara.jpg"
              alt={t("storyTitle")}
              fill
              sizes="160px"
              className="object-cover"
            />
          </motion.div>
        </Reveal>

        {/* Copy & Stats */}
        <Reveal direction="up" delay={0.12} className="lg:col-span-6 space-y-5">
          <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            <span>{t("storyEyebrow")}</span>
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-fg-primary leading-snug">
            {t("storyTitle")}
          </h2>
          <p className="text-sm sm:text-base text-fg-secondary leading-relaxed">
            {t("storyBody")}
          </p>

          <div className="grid grid-cols-3 gap-4 border-y border-border py-5">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-brand-primary">2</p>
              <p className="text-xs text-fg-muted mt-0.5">
                {locale === "ar" ? "فروع متخصصة" : "Dedicated Branches"}
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-brand-primary">100%</p>
              <p className="text-xs text-fg-muted mt-0.5">
                {locale === "ar" ? "الدفع عند الاستلام" : "Cash on Delivery"}
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-brand-accent">32+</p>
              <p className="text-xs text-fg-muted mt-0.5">
                {locale === "ar" ? "صنف مختار للعرض" : "Curated Items"}
              </p>
            </div>
          </div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block">
            <Link
              href="/about"
              className={cn(
                uiButtonVariants({ variant: "primary", size: "lg" }),
                "rounded-xl"
              )}
            >
              <span>{t("storyCta")}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
