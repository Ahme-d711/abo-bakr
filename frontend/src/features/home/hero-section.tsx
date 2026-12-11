"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowLeft, Banknote, LayoutGrid, Sparkles } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Link } from "@/i18n/navigation";
import { uiButtonVariants } from "@/components/ui";
import { smoothEase } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils/cn";

interface GalleryCardItem {
  image: string;
  label: string;
  href: string;
  aspect: "tall" | "square" | "wide";
}

const COLUMN_1: GalleryCardItem[] = [
  {
    image: "/images/products/extra-virgin-olive-oil.jpg",
    label: "زيت زيتون سيوة",
    href: "/products/siwa-extra-virgin-olive-oil",
    aspect: "tall",
  },
  {
    image: "/images/branches/al-atara.jpg",
    label: "توابل العطارة",
    href: "/categories/spices-seasonings",
    aspect: "square",
  },
  {
    image: "/images/products/roasted-almonds-bowl.jpg",
    label: "لوز محمص طازج",
    href: "/products/roasted-california-almonds",
    aspect: "square",
  },
  {
    image: "/images/categories/rice-grains.jpg",
    label: "الأرز والحبوب",
    href: "/categories/rice-grains",
    aspect: "tall",
  },
];

const COLUMN_2: GalleryCardItem[] = [
  {
    image: "/images/hero/hero-main.jpg",
    label: "خيرات سوق أبو بكر",
    href: "/shop",
    aspect: "tall",
  },
  {
    image: "/images/products/clover-raw-honey-jar.jpg",
    label: "عسل نحل طبيعي",
    href: "/products/raw-egyptian-clover-honey",
    aspect: "square",
  },
  {
    image: "/images/promotions/ramadan-seasonal-box.jpg",
    label: "تمور ومختارات الموسم",
    href: "/products/royal-medjool-dates-box",
    aspect: "square",
  },
  {
    image: "/images/products/natural-baladi-ghee.jpg",
    label: "سمن بلدي أصلي",
    href: "/products/natural-egyptian-baladi-ghee",
    aspect: "tall",
  },
];

const COLUMN_3: GalleryCardItem[] = [
  {
    image: "/images/promotions/spices-heritage-banner.jpg",
    label: "بهارات مطحونة يومياً",
    href: "/categories/spices-seasonings",
    aspect: "square",
  },
  {
    image: "/images/branches/al-souq.jpg",
    label: "أساسيات المطبخ",
    href: "/categories/oils-essentials",
    aspect: "tall",
  },
  {
    image: "/images/categories/nuts-dried-fruits.jpg",
    label: "مكسرات فاخرة محمصة",
    href: "/categories/nuts-dried-fruits",
    aspect: "square",
  },
  {
    image: "/images/products/turkish-cardamom-coffee.jpg",
    label: "بن محوّج بالحبهان",
    href: "/products/cardamom-spiced-turkish-coffee",
    aspect: "tall",
  },
];

function MaskedWord({
  children,
  delay,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  return (
    <span className="inline-block overflow-hidden align-bottom pb-1">
      <motion.span
        initial={{ y: "115%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.72, delay, ease: smoothEase }}
        className={cn("inline-block", className)}
      >
        {children}
      </motion.span>
    </span>
  );
}

function KineticPhotoColumn({
  items,
  direction,
  duration,
  className,
}: {
  items: GalleryCardItem[];
  direction: "up" | "down";
  duration: number;
  className?: string;
}) {
  const doubled = [...items, ...items];

  return (
    <div className={cn("flex flex-col overflow-hidden", className)}>
      <motion.div
        animate={{
          y: direction === "up" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex flex-col gap-3.5 sm:gap-4 will-change-transform"
      >
        {doubled.map((item, idx) => (
          <Link
            key={`${item.label}-${idx}`}
            href={item.href}
            className={cn(
              "group relative w-full shrink-0 overflow-hidden rounded-2xl sm:rounded-3xl border border-border-default bg-surface shadow-md transition-shadow duration-300 hover:shadow-xl hover:border-brand-accent/60",
              item.aspect === "tall"
                ? "aspect-[3/4]"
                : item.aspect === "wide"
                ? "aspect-[4/3]"
                : "aspect-square"
            )}
          >
            <Image
              src={item.image}
              alt={item.label}
              fill
              sizes="(max-width: 1024px) 33vw, 18vw"
              quality={90}
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-108"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
            <div className="absolute inset-x-2.5 bottom-2.5 z-10 flex items-center justify-between gap-1">
              <span className="truncate rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md transition-colors group-hover:bg-brand-accent">
                {item.label}
              </span>
            </div>
          </Link>
        ))}
      </motion.div>
    </div>
  );
}

export function HeroSection() {
  const sectionRef = React.useRef<HTMLElement>(null);

  // Scroll-driven depth parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const wallParallaxY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const copyParallaxY = useTransform(scrollYProgress, [0, 1], [0, 30]);

  // Cursor-driven 3D perspective tilt + ambient spotlight
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24 });

  const rotateY = useTransform(smoothX, [0, 1], [-6, 6]);
  const rotateX = useTransform(smoothY, [0, 1], [5, -5]);

  const spotX = useTransform(smoothX, (v) => `${v * 100}%`);
  const spotY = useTransform(smoothY, (v) => `${v * 100}%`);
  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${spotX} ${spotY}, color-mix(in srgb, var(--brand-accent) 13%, transparent), color-mix(in srgb, var(--brand-primary) 9%, transparent) 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[460px] sm:min-h-[520px] lg:min-h-[calc(100dvh-5rem)] w-full items-center overflow-hidden border-b border-border/70"
    >
      {/* Mobile-Only Full-Bleed Kinetic Photo Wall Background behind Text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden lg:hidden"
      >
        <div className="grid h-full w-full grid-cols-3 gap-2.5 px-2.5 opacity-60">
          <KineticPhotoColumn items={COLUMN_1} direction="up" duration={28} />
          <KineticPhotoColumn
            items={COLUMN_2}
            direction="down"
            duration={34}
            className="-mt-8"
          />
          <KineticPhotoColumn items={COLUMN_3} direction="up" duration={31} />
        </div>
        {/* Soft readable veil in both Light & Dark modes */}
        <div className="absolute inset-0 bg-canvas/78 dark:bg-canvas/76 backdrop-blur-[1.5px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-canvas/85 via-canvas/45 to-canvas/90" />
      </div>

      {/* Interactive Cursor-Reactive Brand Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Main 12-Column Stage */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-0 lg:h-[calc(100dvh-5rem)]">
        <div className="grid h-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Kinetic Copy Side (6 cols) */}
          <motion.div
            style={{ y: copyParallaxY }}
            className="lg:col-span-6 space-y-6 lg:py-16"
          >
            {/* Orbiting Conic Light-Beam Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: smoothEase }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <div className="relative inline-flex overflow-hidden rounded-full p-[1.5px] shadow-sm">
                <span
                  aria-hidden="true"
                  className="animate-beam-spin absolute inset-[-120%] bg-[conic-gradient(from_0deg,transparent_0_230deg,var(--brand-accent)_300deg,var(--brand-primary)_360deg)]"
                />
                <span className="relative inline-flex items-center gap-2 rounded-full bg-surface px-4 py-1.5 text-xs font-extrabold text-fg-primary">
                  <Sparkles className="h-3.5 w-3.5 text-brand-accent" />
                  <span>سوق أبو بكر • جودة مصرية أصيلة</span>
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-default bg-surface/85 px-3.5 py-1.5 text-xs font-bold text-fg-secondary backdrop-blur-md">
                <Banknote className="h-3.5 w-3.5 text-brand-primary" />
                <span>الدفع عند الاستلام</span>
              </span>
            </motion.div>

            {/* Per-Word Masked Kinetic Typography (2 Crisp Lines) */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-fg-primary leading-[1.2]">
              <MaskedWord delay={0.08}>خيرات</MaskedWord>{" "}
              <span className="relative inline-block">
                <MaskedWord delay={0.18} className="text-brand-primary">
                  السوق
                </MaskedWord>
                <motion.svg
                  viewBox="0 0 160 14"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-1 start-0 w-full h-3 text-brand-accent"
                >
                  <motion.path
                    d="M3 10C42 3 115 2 157 9"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, delay: 0.55, ease: smoothEase }}
                  />
                </motion.svg>
              </span>{" "}
              <MaskedWord delay={0.28}>وأصالة</MaskedWord>
              <br />
              <MaskedWord delay={0.38} className="text-brand-accent">
                العطارة
              </MaskedWord>{" "}
              <MaskedWord delay={0.46}>في</MaskedWord>{" "}
              <MaskedWord delay={0.52}>مكان</MaskedWord>{" "}
              <MaskedWord delay={0.58}>واحد</MaskedWord>
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.48, ease: smoothEase }}
              className="max-w-lg text-sm sm:text-base lg:text-lg text-fg-secondary leading-relaxed"
            >
              تشكيلة منتقاة من أجود السلع الغذائية، زيت زيتون سيوة، السمن البلدي، التوابل المطحونة طازجاً، والمكسرات المحمصة — تصلك لباب بيتك.
            </motion.p>

            {/* Magnetic Spring CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.58, ease: smoothEase }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                <Link
                  href="/shop"
                  className={cn(
                    uiButtonVariants({ variant: "primary", size: "lg" }),
                    "h-13 rounded-full px-8 text-sm sm:text-base font-extrabold shadow-md group/cta"
                  )}
                >
                  <span>تسوّق الآن</span>
                  <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover/cta:-translate-x-1.5" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                <Link
                  href="/categories"
                  className={cn(
                    uiButtonVariants({ variant: "outline", size: "lg" }),
                    "h-13 rounded-full px-7 bg-surface/90 backdrop-blur-xs"
                  )}
                >
                  <LayoutGrid className="h-4 w-4 text-brand-accent" />
                  <span>تصفح الأقسام</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Quick Category Pills — Always 4 Side-by-Side */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.7, ease: smoothEase }}
              className="grid grid-cols-4 gap-1.5 sm:flex sm:flex-nowrap sm:items-center sm:gap-2 pt-2"
            >
              {[
                { label: "الأرز والحبوب", href: "/categories/rice-grains" },
                { label: "الزيوت والسمن", href: "/categories/oils-essentials" },
                { label: "التوابل والبهارات", href: "/categories/spices-seasonings" },
                { label: "المكسرات والتمور", href: "/categories/nuts-dried-fruits" },
              ].map((chip) => (
                <Link
                  key={chip.href}
                  href={chip.href}
                  className="inline-flex items-center justify-center truncate rounded-full border border-border bg-surface/85 px-2 py-1.5 text-[10px] sm:px-3.5 sm:text-xs font-bold text-fg-secondary transition-all duration-200 hover:border-brand-primary hover:bg-brand-primary-soft hover:text-brand-primary"
                >
                  {chip.label}
                </Link>
              ))}
            </motion.div>
          </motion.div>

          {/* 3-Column Counter-Scrolling 3D Kinetic Photo Wall — Desktop Side-by-Side */}
          <div
            className="hidden lg:block lg:col-span-6 relative lg:h-full lg:self-stretch overflow-hidden"
            style={{ perspective: "1200px" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: smoothEase }}
              style={{
                rotateX,
                rotateY,
                y: wallParallaxY,
                transformStyle: "preserve-3d",
              }}
              className="relative grid h-full w-full grid-cols-3 gap-3 sm:gap-4"
            >
              <KineticPhotoColumn items={COLUMN_1} direction="up" duration={28} />
              <KineticPhotoColumn
                items={COLUMN_2}
                direction="down"
                duration={34}
                className="-mt-10"
              />
              <KineticPhotoColumn items={COLUMN_3} direction="up" duration={31} />
            </motion.div>

            {/* Very subtle thin edge fade at top & bottom */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 bg-gradient-to-b from-canvas/80 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-canvas/80 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
