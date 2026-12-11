"use client";

import * as React from "react";
import Image from "next/image";
import {
  ArrowLeft,
  Award,
  Banknote,
  Compass,
  Layers,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
} from "lucide-react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  animate,
} from "motion/react";
import { Link } from "@/i18n/navigation";
import { uiButtonVariants } from "@/components/ui";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  smoothEase,
} from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils/cn";

function AnimatedCounter({
  to,
  suffix = "",
  prefix = "",
}: {
  to: number;
  suffix?: string;
  prefix?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: smoothEase,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

const TIMELINE_STEPS = [
  {
    step: "01",
    badge: "البداية",
    title: "ثقة السوق المصري الأصيل",
    desc: "بدأنا بهدف واضح: توفير أجود السلع الغذائية الأساسية من أرز وزيوت وبقوليات مختارة بعناية لتناسب كل بيت مصري.",
    icon: Store,
  },
  {
    step: "02",
    badge: "التخصص",
    title: "إطلاق فرع العطارة المتخصص",
    desc: "أفردنا للعطارة فرعاً مستقلاً يعتني بطحن التوابل يومياً، وتحضير الخلطات الشرقية الأصيلة، وتحميص المكسرات الطازجة.",
    icon: Sparkles,
  },
  {
    step: "03",
    badge: "المستقبل",
    title: "تجربة تسوق رقمية جاهزة لـ Dexef ERP",
    desc: "نجمع اليوم بين جودة فروعنا وتجربة طلب إلكترونية سريعة بالدفع عند الاستلام، مع بنية تقنية جاهزة للربط المباشر مع نظام Dexef ERP.",
    icon: Layers,
  },
];

export function AboutExperience() {
  const heroRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });

  const mainImgY = useTransform(scrollYProgress, [0, 1], [24, -36]);
  const insetImgY = useTransform(scrollYProgress, [0, 1], [-20, 44]);

  const values = [
    {
      icon: Award,
      num: "01",
      title: "أمانة الاختيار",
      desc: "نختار كل صنف بعناية وكأننا نختاره لمائدة بيوتنا، مع رقابة مستمرة على النضارة والتخزين.",
      tone: "primary" as const,
    },
    {
      icon: Compass,
      num: "02",
      title: "تخصص حقيقي",
      desc: "فصلنا تجربة فرع السوق عن فرع العطارة ليحصل كل قسم على العناية والخبرة التي يستحقها.",
      tone: "accent" as const,
    },
    {
      icon: ShieldCheck,
      num: "03",
      title: "راحة العميل أولاً",
      desc: "تجربة طلب واضحة، تغليف محكم، توصيل منظم، ودفع عند الاستلام بكل شفافية وموثوقية.",
      tone: "primary" as const,
    },
  ];

  const stats = [
    { value: 2, suffix: "", prefix: "", label: "فروع متخصصة", sub: "فرع السوق وفرع العطارة" },
    { value: 32, suffix: "+", prefix: "", label: "صنف مختار للعرض", sub: "بقالة وتوابل ومكسرات" },
    { value: 100, suffix: "%", prefix: "", label: "الدفع عند الاستلام", sub: "بدون أي مخاطرة أو بطاقات" },
    { value: 60, suffix: " د", prefix: "", label: "متوسط التجهيز", sub: "تعبئة وطحن طازج يومياً" },
  ];

  return (
    <div className="space-y-20">
      {/* 1. Kinetic Storytelling Hero with Dual Counter-Parallax Photos */}
      <div
        ref={heroRef}
        className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
      >
        <div className="lg:col-span-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: smoothEase }}
            className="relative inline-flex overflow-hidden rounded-full p-[1.5px] shadow-xs"
          >
            <span
              aria-hidden="true"
              className="animate-beam-spin absolute inset-[-120%] bg-[conic-gradient(from_0deg,transparent_0_230deg,var(--brand-accent)_300deg,var(--brand-primary)_360deg)]"
            />
            <span className="relative inline-flex items-center gap-2 rounded-full bg-surface px-4 py-1.5 text-xs font-extrabold text-fg-primary">
              <Sparkles className="h-3.5 w-3.5 text-brand-accent" />
              <span>قصة سوق أبو بكر</span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: smoothEase }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-fg-primary leading-[1.2]"
          >
            جودة يثق بها{" "}
            <span className="text-brand-primary">البيت المصري</span>
            <br />
            <span className="text-brand-accent">كل يوم</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: smoothEase }}
            className="text-base sm:text-lg text-fg-secondary leading-relaxed"
          >
            انطلق سوق أبو بكر برؤية واضحة: أن نجمع للأسرة المصرية بين ثقة السوق التقليدي في اختيار أجود السلع الغذائية، وحرفية العطارة الأصيلة في تحميص وطحن التوابل والأعشاب الطازجة.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: smoothEase }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <Link
              href="/shop"
              className={cn(
                uiButtonVariants({ variant: "primary", size: "lg" }),
                "h-12 rounded-full px-7 group/cta"
              )}
            >
              <span>اكتشف منتجاتنا</span>
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover/cta:-translate-x-1" />
            </Link>
            <Link
              href="/branches"
              className={cn(
                uiButtonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-full px-6"
              )}
            >
              <span>تعرّف على فرعينا</span>
            </Link>
          </motion.div>
        </div>

        {/* Counter-Parallax Layered Photography */}
        <div className="lg:col-span-6 relative pb-10 sm:pb-12">
          <motion.div
            style={{ y: mainImgY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-border-default bg-surface shadow-2xl"
          >
            <Image
              src="/images/about/brand-story-market.jpg"
              alt="سوق أبو بكر — جودة يثق بها البيت المصري"
              fill
              priority
              quality={95}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>

          {/* Counter-scrolling floating artisan spice inset */}
          <motion.div
            style={{ y: insetImgY }}
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.25, ease: smoothEase }}
            className="hidden sm:block absolute -bottom-4 -start-6 h-40 w-52 overflow-hidden rounded-3xl border-4 border-canvas bg-surface shadow-2xl"
          >
            <Image
              src="/images/branches/al-atara.jpg"
              alt="فرع العطارة — توابل طازجة"
              fill
              sizes="210px"
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>

      {/* 2. Animated Live Counters Band */}
      <StaggerGrid
        staggerDelay={0.08}
        className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6"
      >
        {stats.map((stat) => (
          <StaggerItem key={stat.label}>
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-xs transition-colors hover:border-brand-primary/45 hover:shadow-md"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -end-10 h-28 w-28 rounded-full bg-brand-primary/10 blur-2xl transition-opacity duration-300 group-hover:bg-brand-accent/18"
              />
              <p className="text-3xl sm:text-4xl font-black text-brand-primary">
                <AnimatedCounter
                  to={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />
              </p>
              <p className="mt-2 text-sm font-extrabold text-fg-primary">{stat.label}</p>
              <p className="mt-0.5 text-xs text-fg-muted">{stat.sub}</p>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerGrid>

      {/* 3. Animated Journey Timeline */}
      <section className="space-y-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
              <span>مسيرتنا</span>
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-fg-primary">
              من السوق التقليدي إلى تجربة عصرية متكاملة
            </h2>
          </div>
        </Reveal>

        <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Connecting Line (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute top-11 inset-x-16 h-[2px] bg-gradient-to-l from-brand-primary/40 via-brand-accent/50 to-brand-primary/40"
          />

          {TIMELINE_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} delay={idx * 0.12}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="group relative flex h-full flex-col rounded-3xl border border-border bg-surface p-6 sm:p-7 shadow-xs transition-all hover:border-brand-accent/50 hover:shadow-lg"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary text-brand-primary-fg shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-surface-subtle px-3 py-1 font-mono text-xs font-extrabold text-brand-accent">
                      {item.badge} • {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-fg-primary">{item.title}</h3>
                  <p className="mt-2 text-sm text-fg-secondary leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 4. Interactive Values Cards */}
      <section className="space-y-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
              <span>مبادئنا</span>
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-fg-primary">
              قيمنا في سوق أبو بكر
            </h2>
          </div>
        </Reveal>

        <StaggerGrid staggerDelay={0.1} className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, num, title, desc, tone }) => {
            const isAccent = tone === "accent";
            return (
              <StaggerItem key={title}>
                <div
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface p-7 shadow-xs transition-all duration-300 hover:shadow-xl",
                    isAccent ? "hover:border-brand-accent/60" : "hover:border-brand-primary/60"
                  )}
                >
                  {/* Top animated accent sweep */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-0 top-0 h-1 origin-start scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100",
                      isAccent ? "bg-brand-accent" : "bg-brand-primary"
                    )}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 end-5 font-mono text-6xl font-black text-fg-primary/[0.04] transition-transform duration-300 group-hover:-translate-y-1.5"
                  >
                    {num}
                  </span>

                  <div
                    className={cn(
                      "flex h-13 w-13 items-center justify-center rounded-2xl transition-all duration-300 group-hover:rotate-6 group-hover:scale-110",
                      isAccent
                        ? "bg-brand-accent-soft text-brand-accent group-hover:bg-brand-accent group-hover:text-white"
                        : "bg-brand-primary-soft text-brand-primary group-hover:bg-brand-primary group-hover:text-brand-primary-fg"
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-fg-primary">{title}</h3>
                  <p className="mt-2 text-sm text-fg-secondary leading-relaxed">{desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </section>

      {/* 5. Future ERP Readiness + Active CTA Banner */}
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-brand-primary/25 bg-gradient-to-br from-brand-primary-soft/75 via-surface to-brand-accent-soft/45 p-7 sm:p-10 shadow-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-brand-primary text-brand-primary-fg shadow-md">
                <Layers className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-fg-primary">
                  جاهزية تقنية متكاملة مع نظام Dexef ERP
                </h2>
                <p className="mt-2 text-sm text-fg-secondary leading-relaxed">
                  تعتمد عملياتنا التجارية على نظام Dexef ERP كمرجع أساسي للمخزون والأسعار، مع خطة ربط متكاملة عبر الخادم في المرحلة القادمة لضمان دقة التوافر وسرعة التوصيل.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-bold text-fg-primary">
                  <span className="inline-flex items-center gap-1.5">
                    <Banknote className="h-4 w-4 text-brand-primary" />
                    الدفع عند الاستلام
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="h-4 w-4 text-brand-accent" />
                    تغليف محكم وتوصيل سريع
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/shop"
                className={cn(
                  uiButtonVariants({ variant: "accent", size: "lg" }),
                  "rounded-full px-7"
                )}
              >
                <span>ابدأ التسوق الآن</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className={cn(
                  uiButtonVariants({ variant: "outline", size: "lg" }),
                  "rounded-full px-6 bg-surface"
                )}
              >
                <span>تواصل معنا</span>
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
