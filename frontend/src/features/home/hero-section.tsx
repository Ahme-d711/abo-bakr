"use client";

import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  ChevronDown,
  Sparkles,
  Store,
} from "lucide-react";
import { motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/types";
import { Link } from "@/i18n/navigation";
import { UiBadge, uiButtonVariants } from "@/components/ui";
import { smoothEase } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils/cn";

export function HeroSection() {
  const locale = useLocale() as Locale;
  const t = useTranslations("hero");
  const tBranch = useTranslations("branches");
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section
      style={{ minHeight: "100dvh" }}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden border-b border-border/70"
    >
      {/* Ambient Botanical & Saffron Glows (blends cleanly over the Home grid) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 start-[-6%] h-[480px] w-[480px] rounded-full bg-brand-primary/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 end-[-4%] h-[460px] w-[460px] rounded-full bg-brand-accent/14 blur-[130px]"
      />

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-20 sm:px-6 sm:pt-32 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Top Pills */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: smoothEase }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <UiBadge variant="solidAccent" className="px-3.5 py-1 text-xs shadow-sm">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {locale === "ar" ? "فرع السوق وفرع العطارة" : "Al Souq & Al Atara"}
                </span>
              </UiBadge>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-default bg-surface/80 px-3.5 py-1 text-xs font-bold text-fg-primary backdrop-blur-md">
                <Banknote className="h-3.5 w-3.5 text-brand-primary" />
                <span>{t("codHighlight")}</span>
              </span>
            </motion.div>

            {/* 2-Line Signature Brand Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: smoothEase }}
              className="text-3xl sm:text-5xl lg:text-[3.45rem] font-extrabold tracking-tight text-fg-primary leading-[1.22]"
            >
              {locale === "ar" ? (
                <>
                  خيرات{" "}
                  <span className="relative inline-block text-brand-primary">
                    السوق
                    <motion.svg
                      viewBox="0 0 160 14"
                      fill="none"
                      aria-hidden="true"
                      className="absolute -bottom-1.5 start-0 w-full h-3 text-brand-accent"
                    >
                      <motion.path
                        d="M3 10C42 3 115 2 157 9"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.85, delay: 0.45, ease: smoothEase }}
                      />
                    </motion.svg>
                  </span>{" "}
                  وأصالة
                  <br className="hidden sm:inline" />{" "}
                  <span className="text-brand-accent">العطارة</span> في مكان واحد
                </>
              ) : (
                <>
                  Market{" "}
                  <span className="relative inline-block text-brand-primary">
                    Freshness
                    <motion.svg
                      viewBox="0 0 180 14"
                      fill="none"
                      aria-hidden="true"
                      className="absolute -bottom-1.5 start-0 w-full h-3 text-brand-accent"
                    >
                      <motion.path
                        d="M3 10C48 3 130 2 177 9"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.85, delay: 0.45, ease: smoothEase }}
                      />
                    </motion.svg>
                  </span>{" "}
                  &amp; Heritage
                  <br className="hidden sm:inline" />{" "}
                  <span className="text-brand-accent">Spices</span> in One Place
                </>
              )}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: smoothEase }}
              className="max-w-xl text-sm sm:text-base lg:text-[1.0625rem] text-fg-secondary leading-relaxed"
            >
              {t("subtitle")}
            </motion.p>

            {/* Primary CTA + Branch Direct Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: smoothEase }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Link
                href="/shop"
                className={cn(
                  uiButtonVariants({ variant: "accent", size: "lg" }),
                  "h-12 rounded-xl px-7 text-sm sm:text-base font-extrabold shadow-lg group/cta"
                )}
              >
                <span>{t("ctaPrimary")}</span>
                <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1 rtl:group-hover/cta:-translate-x-1" />
              </Link>

              <Link
                href="/shop?branch=al-souq"
                className={cn(
                  uiButtonVariants({ variant: "outline", size: "lg" }),
                  "h-12 rounded-xl px-5 bg-surface/80 backdrop-blur-xs"
                )}
              >
                <Store className="h-4 w-4 text-branch-souq" />
                <span>{tBranch("al-souq.name")}</span>
              </Link>

              <Link
                href="/shop?branch=al-atara"
                className={cn(
                  uiButtonVariants({ variant: "outline", size: "lg" }),
                  "h-12 rounded-xl px-5 bg-surface/80 backdrop-blur-xs"
                )}
              >
                <Sparkles className="h-4 w-4 text-branch-atara" />
                <span>{tBranch("al-atara.name")}</span>
              </Link>
            </motion.div>

            {/* Refined Minimal Metrics Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38, ease: smoothEase }}
              className="grid grid-cols-3 gap-4 border-t border-border/80 pt-6 max-w-lg"
            >
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-brand-primary">
                  {locale === "ar" ? "٢ فرع" : "2 Branches"}
                </p>
                <p className="mt-0.5 text-xs text-fg-muted">
                  {locale === "ar" ? "السوق والعطارة" : "Al Souq & Al Atara"}
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-brand-accent">100%</p>
                <p className="mt-0.5 text-xs text-fg-muted">
                  {locale === "ar" ? "دفع عند الاستلام" : "Cash on Delivery"}
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-fg-primary">
                  {locale === "ar" ? "طازج" : "Fresh"}
                </p>
                <p className="mt-0.5 text-xs text-fg-muted">
                  {locale === "ar" ? "تعبئة وطحن يومي" : "Daily ground & packed"}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Single Crisp Sculptural Hero Photograph (Zero Clutter, Zero Hover Zoom) */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: smoothEase }}
              className="relative"
            >
              {/* Subtle soft offset border frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2.5rem] border border-brand-primary/20 bg-gradient-to-tr from-brand-primary/10 via-transparent to-brand-accent/10"
              />

              {/* Single Clean Framed Photo */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-border-default bg-surface shadow-2xl">
                <Image
                  src="/images/hero/hero-main.jpg"
                  alt={t("title")}
                  fill
                  priority
                  quality={100}
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[2rem]" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle Animated Scroll-Down Cue pinned cleanly at bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        style={{ bottom: "1.5rem" }}
        className="pointer-events-none absolute inset-x-0 z-10 flex justify-center"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1 text-fg-muted"
        >
          <span className="text-[11px] font-semibold tracking-wider">
            {locale === "ar" ? "تصفح المزيد" : "Scroll to explore"}
          </span>
          <ChevronDown className="h-4 w-4 text-brand-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
