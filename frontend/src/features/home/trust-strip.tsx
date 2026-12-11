"use client";

import * as React from "react";
import Image from "next/image";
import { Award, Banknote, Sparkles, Store, Truck } from "lucide-react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils/cn";

export function TrustStrip() {
  const t = useTranslations("trust");
  const [activeIndex, setActiveIndex] = React.useState(0);

  const items = [
    {
      num: "01",
      icon: Award,
      title: t("qualityTitle"),
      desc: t("qualityDesc"),
      image: "/images/hero/hero-main.jpg",
      caption: "اختيار يومي لأجود المحاصيل والتوابل الأصلية",
      accent: "primary" as const,
    },
    {
      num: "02",
      icon: Banknote,
      title: t("codTitle"),
      desc: t("codDesc"),
      image: "/images/branches/al-souq.jpg",
      caption: "اطلب بثقة وادفع نقداً فور استلام طلبك",
      accent: "accent" as const,
    },
    {
      num: "03",
      icon: Truck,
      title: t("deliveryTitle"),
      desc: t("deliveryDesc"),
      image: "/images/promotions/ramadan-seasonal-box.jpg",
      caption: "تغليف محكم يحفظ نكهة وجودة كل منتج",
      accent: "primary" as const,
    },
    {
      num: "04",
      icon: Store,
      title: t("branchesTitle"),
      desc: t("branchesDesc"),
      image: "/images/branches/al-atara.jpg",
      caption: "خبرة فرع السوق وأصالة فرع العطارة معاً",
      accent: "accent" as const,
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <Reveal>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Right Side (RTL Start): 2x2 Sculptural Bento Feature Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-accent">
                <Sparkles className="h-3.5 w-3.5" />
                <span>لماذا سوق أبو بكر؟</span>
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-fg-primary">
                جودة استثنائية في كل تفصيلة
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {items.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activeIndex === idx;
                const isAccent = item.accent === "accent";

                return (
                  <motion.button
                    key={item.num}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    whileTap={{ scale: 0.98 }}
                    className={cn(
                      "group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 text-start transition-all duration-300 cursor-pointer min-h-[188px]",
                      isActive
                        ? isAccent
                          ? "border-brand-accent/60 bg-surface shadow-lg ring-1 ring-brand-accent/25"
                          : "border-brand-primary/60 bg-surface shadow-lg ring-1 ring-brand-primary/25"
                        : "border-border bg-surface/80 hover:border-border-strong"
                    )}
                  >
                    {/* Corner Radial Bloom on Active/Hover */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute -top-12 -end-12 h-36 w-36 rounded-full blur-2xl transition-opacity duration-500",
                        isAccent ? "bg-brand-accent/25" : "bg-brand-primary/25",
                        isActive ? "opacity-100" : "opacity-0"
                      )}
                    />

                    {/* Subtle Oversized Editorial Watermark Number */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute bottom-2 end-4 font-mono text-5xl font-black leading-none select-none transition-all duration-300",
                        isActive
                          ? isAccent
                            ? "text-brand-accent/18 -translate-y-1"
                            : "text-brand-primary/18 -translate-y-1"
                          : "text-fg-primary/[0.05]"
                      )}
                    >
                      {item.num}
                    </span>

                    {/* Top Icon & Status Dot */}
                    <div className="relative z-10 flex items-center justify-between">
                      <motion.div
                        animate={{
                          scale: isActive ? 1.08 : 1,
                          rotate: isActive ? -6 : 0,
                        }}
                        transition={{ type: "spring", stiffness: 360, damping: 20 }}
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300",
                          isActive
                            ? isAccent
                              ? "bg-brand-accent text-white shadow-md"
                              : "bg-brand-primary text-brand-primary-fg shadow-md"
                            : "bg-surface-subtle text-brand-primary"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </motion.div>

                      <span
                        className={cn(
                          "h-2 w-2 rounded-full transition-all duration-300",
                          isActive
                            ? isAccent
                              ? "scale-125 bg-brand-accent shadow-[0_0_10px_var(--brand-accent)]"
                              : "scale-125 bg-brand-primary shadow-[0_0_10px_var(--brand-primary)]"
                            : "bg-border-strong"
                        )}
                      />
                    </div>

                    {/* Title & Description */}
                    <div className="relative z-10 mt-5">
                      <h3
                        className={cn(
                          "text-base font-extrabold transition-colors duration-200",
                          isActive
                            ? isAccent
                              ? "text-brand-accent"
                              : "text-brand-primary"
                            : "text-fg-primary"
                        )}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-fg-secondary leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Left Side (RTL End): Interactive 3D Fanned Photo Card Deck */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-6">
            <div className="relative h-[380px] sm:h-[440px] w-full max-w-[420px]">
              {items.map((item, idx) => {
                // Compute relative stack order so activeIndex is always on top (offset = 0)
                const offset = (idx - activeIndex + items.length) % items.length;
                const isFront = offset === 0;

                const deckTransforms = [
                  { rotate: 0, scale: 1, x: 0, y: 0, opacity: 1, zIndex: 40 },
                  { rotate: -5, scale: 0.94, x: -18, y: 14, opacity: 0.88, zIndex: 30 },
                  { rotate: 4.5, scale: 0.88, x: 16, y: 26, opacity: 0.72, zIndex: 20 },
                  { rotate: -8, scale: 0.82, x: -10, y: 36, opacity: 0.52, zIndex: 10 },
                ];

                const pose = deckTransforms[offset];

                return (
                  <motion.div
                    key={item.num}
                    onClick={() => setActiveIndex(idx)}
                    animate={{
                      rotate: pose.rotate,
                      scale: pose.scale,
                      x: pose.x,
                      y: pose.y,
                      opacity: pose.opacity,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 24,
                    }}
                    style={{ zIndex: pose.zIndex }}
                    className={cn(
                      "absolute inset-0 overflow-hidden rounded-[2rem] border-2 bg-surface shadow-2xl cursor-pointer",
                      isFront ? "border-brand-primary/50" : "border-border-default"
                    )}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      quality={95}
                      sizes="(max-width: 1024px) 90vw, 420px"
                      className="object-cover object-center"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                    {/* Active Front Card Caption */}
                    <motion.div
                      animate={{ opacity: isFront ? 1 : 0, y: isFront ? 0 : 12 }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-x-4 bottom-4 z-10 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/50 px-4 py-3 text-white backdrop-blur-md"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-accent font-mono text-xs font-extrabold text-white">
                        {item.num}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-white">{item.title}</p>
                        <p className="truncate text-[11px] text-white/80">{item.caption}</p>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
