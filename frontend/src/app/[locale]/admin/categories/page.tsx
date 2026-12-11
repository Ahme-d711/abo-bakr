"use client";

import * as React from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { Category, Locale } from "@/types";
import { catalogService } from "@/services";
import {
  UiBadge,
  UiCard,
  UiCardContent,
} from "@/components/ui";

export default function AdminCategoriesPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("admin");
  const tBranch = useTranslations("branches");
  const [categories, setCategories] = React.useState<Category[]>([]);

  React.useEffect(() => {
    catalogService.getCategories().then(setCategories);
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-extrabold text-fg-primary">{t("nav.categories")}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <UiCard key={cat.id} className="overflow-hidden">
            <div className="relative h-36 w-full bg-surface-subtle">
              <Image
                src={cat.image}
                alt={locale === "ar" ? cat.nameAr : cat.nameEn}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <UiCardContent className="p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-bold text-fg-primary">
                  {locale === "ar" ? cat.nameAr : cat.nameEn}
                </h3>
                <UiBadge variant="neutral">
                  {cat.productCount} {locale === "ar" ? "منتج" : "items"}
                </UiBadge>
              </div>
              <p className="text-xs text-fg-muted line-clamp-2">
                {locale === "ar" ? cat.descriptionAr : cat.descriptionEn}
              </p>
              <div className="flex gap-1.5 flex-wrap pt-1">
                {cat.branchIds.map((b) => (
                  <UiBadge key={b} variant={b === "al-souq" ? "souq" : "atara"}>
                    {tBranch(`${b}.name`)}
                  </UiBadge>
                ))}
              </div>
            </UiCardContent>
          </UiCard>
        ))}
      </div>
    </div>
  );
}
