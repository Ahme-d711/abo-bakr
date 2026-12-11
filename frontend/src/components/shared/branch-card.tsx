"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, MapPin, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Branch, Locale } from "@/types";
import { useRouter } from "@/i18n/navigation";
import { useStore } from "@/components/providers/app-providers";
import { UiBadge, UiButton } from "@/components/ui";
import { cn } from "@/lib/utils/cn";

export interface BranchCardProps {
  branch: Branch;
  variant?: "showcase" | "compact";
  className?: string;
}

export function BranchCard({ branch, variant = "showcase", className }: BranchCardProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("branches");
  const router = useRouter();
  const { setSelectedBranch } = useStore();

  const name = locale === "ar" ? branch.nameAr : branch.nameEn;
  const tagline = locale === "ar" ? branch.taglineAr : branch.taglineEn;
  const description = locale === "ar" ? branch.descriptionAr : branch.descriptionEn;
  const address = locale === "ar" ? branch.addressAr : branch.addressEn;
  const hours = locale === "ar" ? branch.hoursAr : branch.hoursEn;
  const highlights = locale === "ar" ? branch.highlightsAr : branch.highlightsEn;
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;

  const isSouq = branch.id === "al-souq";

  const handleBrowse = () => {
    setSelectedBranch(branch.id);
    router.push(`/shop?branch=${branch.id}`);
  };

  return (
    <div
      className={cn(
        "group relative h-full rounded-[2.08rem] p-[1.5px] transition-shadow duration-500",
        isSouq
          ? "hover:shadow-[0_24px_54px_-18px_color-mix(in_srgb,var(--branch-souq)_55%,transparent)]"
          : "hover:shadow-[0_24px_54px_-18px_color-mix(in_srgb,var(--branch-atara)_55%,transparent)]",
        className
      )}
    >
      {/* Signature Orbiting Conic Light-Beam Perimeter on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.08rem]"
      >
        <div
          className={cn(
            "animate-beam-spin absolute inset-[-60%] opacity-0 transition-opacity duration-500 group-hover:opacity-100",
            isSouq
              ? "bg-[conic-gradient(from_0deg,transparent_0_210deg,var(--branch-souq)_290deg,#5be896_360deg)]"
              : "bg-[conic-gradient(from_0deg,transparent_0_210deg,var(--branch-atara)_290deg,#ffad78_360deg)]"
          )}
        />
      </div>

      {/* Inner Card Body */}
      <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-surface transition-colors duration-300 group-hover:border-transparent">
        {/* Panoramic Image Header */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle">
          <Image
            src={branch.image}
            alt={name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-300 group-hover:from-black/90" />

          {/* Ambient Branch Glow Seam */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-0 h-16 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-75",
              isSouq ? "bg-branch-souq/45" : "bg-branch-atara/45"
            )}
          />

          <div className="absolute bottom-5 start-5 end-5 flex flex-col gap-2 text-white transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
            <UiBadge
              variant={isSouq ? "solidPrimary" : "solidAccent"}
              className="w-fit px-3.5 py-1 text-xs shadow-sm transition-transform duration-300 group-hover:scale-105"
            >
              {name}
            </UiBadge>
            <h3 className="text-xl sm:text-2xl font-extrabold leading-tight">{tagline}</h3>
          </div>
        </div>

        {/* Content & Staggered Cascade Highlights */}
        <div className="relative flex flex-1 flex-col p-6 sm:p-7">
          <p className="text-sm text-fg-secondary leading-relaxed">{description}</p>

          {variant === "showcase" && (
            <ul className="mt-5 space-y-2.5">
              {highlights.map((item, idx) => (
                <li
                  key={item}
                  style={{ transitionDelay: `${idx * 65}ms` }}
                  className="flex items-start gap-2.5 text-sm text-fg-primary transition-transform duration-300 ease-out group-hover:-translate-x-1.5 ltr:group-hover:translate-x-1.5"
                >
                  <CheckCircle2
                    className={cn(
                      "mt-0.5 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:scale-115",
                      isSouq ? "text-branch-souq" : "text-branch-atara"
                    )}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 space-y-2 border-t border-border pt-4 text-xs text-fg-muted">
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
              <span>{address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
              <span>{hours}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
              <span dir="ltr">{branch.phone}</span>
            </div>
          </div>

          <div className="mt-6 pt-1">
            <UiButton
              onClick={handleBrowse}
              variant={isSouq ? "primary" : "accent"}
              className="w-full rounded-full"
              size="lg"
            >
              <span>{t("browseBranch")}</span>
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1.5 ltr:group-hover:translate-x-1.5" />
            </UiButton>
          </div>
        </div>
      </div>
    </div>
  );
}
