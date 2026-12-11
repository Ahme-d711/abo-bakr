"use client";

import { Headphones, PackageSearch, PhoneCall } from "lucide-react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { uiButtonVariants } from "@/components/ui";
import { Reveal } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils/cn";

export function CustomerCareSection() {
  const t = useTranslations("home");

  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 pb-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-brand-primary/20 bg-gradient-to-br from-brand-primary-soft/75 via-surface to-brand-accent-soft/45 p-7 sm:p-10 lg:flex-row lg:items-center shadow-xs">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-brand-primary text-brand-primary-fg shadow-sm">
              <Headphones className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand-accent">
                {t("serviceEyebrow")}
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-fg-primary">
                {t("serviceTitle")}
              </h2>
              <p className="mt-1.5 text-sm text-fg-secondary leading-relaxed">
                {t("serviceSubtitle")}
              </p>
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:items-center sm:gap-3 shrink-0">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
              <Link
                href="/contact"
                className={cn(
                  uiButtonVariants({ variant: "primary", size: "lg" }),
                  "w-full rounded-xl px-3 sm:px-6 text-xs sm:text-sm"
                )}
              >
                <PhoneCall className="h-4 w-4 shrink-0" />
                <span className="truncate">{t("serviceCall")}</span>
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
              <Link
                href="/track-order"
                className={cn(
                  uiButtonVariants({ variant: "outline", size: "lg" }),
                  "w-full rounded-xl bg-surface px-3 sm:px-6 text-xs sm:text-sm"
                )}
              >
                <PackageSearch className="h-4 w-4 shrink-0" />
                <span className="truncate">{t("serviceTrack")}</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
