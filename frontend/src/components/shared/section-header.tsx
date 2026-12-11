"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { Locale } from "@/types";
import { Link } from "@/i18n/navigation";
import { smoothEase } from "./motion-primitives";
import { cn } from "@/lib/utils/cn";

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: string;
  locale: Locale;
  align?: "start" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionHref,
  locale,
  align = "start",
  className,
}: SectionHeaderProps) {
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: smoothEase }}
      className={cn(
        "flex flex-col gap-3",
        align === "center"
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && (
          <p className="mb-1.5 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            <span>{eyebrow}</span>
          </p>
        )}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-fg-primary">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm sm:text-base text-fg-secondary leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs sm:text-sm font-bold text-brand-primary shadow-xs transition-all hover:border-brand-primary hover:bg-brand-primary-soft shrink-0 group"
        >
          <span>{actionLabel}</span>
          <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
        </Link>
      )}
    </motion.div>
  );
}
