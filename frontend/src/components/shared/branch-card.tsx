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
        "group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-surface shadow-sm transition-all duration-300",
        isSouq
          ? "hover:border-branch-souq/60 hover:ring-4 hover:ring-branch-souq/12"
          : "hover:border-branch-atara/60 hover:ring-4 hover:ring-branch-atara/12",
        className
      )}
    >
      {/* Signature Top Color-Coded Beam */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 z-20 h-1 origin-start scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100",
          isSouq ? "bg-branch-souq" : "bg-branch-atara"
        )}
      />

      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle">
        <Image
          src={branch.image}
          alt={name}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
        <div className="absolute bottom-5 start-5 end-5 flex flex-col gap-2 text-white">
          <UiBadge
            variant={isSouq ? "solidPrimary" : "solidAccent"}
            className="w-fit px-3 py-1 text-xs shadow-sm"
          >
            {name}
          </UiBadge>
          <h3 className="text-xl sm:text-2xl font-extrabold leading-tight">{tagline}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-sm text-fg-secondary leading-relaxed">{description}</p>

        {variant === "showcase" && (
          <ul className="mt-5 space-y-2.5">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-fg-primary">
                <CheckCircle2
                  className={cn(
                    "mt-0.5 h-4 w-4 shrink-0",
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
            className="w-full rounded-xl"
            size="lg"
          >
            <span>{t("browseBranch")}</span>
            <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </UiButton>
        </div>
      </div>
    </div>
  );
}
