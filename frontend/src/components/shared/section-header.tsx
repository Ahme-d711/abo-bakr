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

  if (align === "center") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: smoothEase }}
        className={cn("mx-auto flex max-w-2xl flex-col items-center text-center gap-2", className)}
      >
        {eyebrow && (
          <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            <span>{eyebrow}</span>
          </p>
        )}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-fg-primary">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm sm:text-base text-fg-secondary leading-relaxed">
            {subtitle}
          </p>
        )}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: smoothEase }}
      className={cn("flex flex-col gap-2", className)}
    >
      {eyebrow && (
        <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
          <span>{eyebrow}</span>
        </p>
      )}

      {/* Title & Action Link cleanly paired on the same row on Mobile & Desktop */}
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-fg-primary">
          {title}
        </h2>

        {actionLabel && actionHref && (
          <Link
            href={actionHref}
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-border-default bg-surface/90 ps-3.5 pe-1.5 py-1.5 text-xs sm:text-sm font-bold text-fg-primary shadow-xs backdrop-blur-sm transition-all duration-200 hover:border-brand-primary hover:bg-brand-primary-soft hover:text-brand-primary"
          >
            <span className="whitespace-nowrap">{actionLabel}</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-primary-soft text-brand-primary transition-all duration-200 group-hover:bg-brand-primary group-hover:text-brand-primary-fg">
              <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5" />
            </span>
          </Link>
        )}
      </div>

      {subtitle && (
        <p className="max-w-2xl text-xs sm:text-base text-fg-secondary leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
