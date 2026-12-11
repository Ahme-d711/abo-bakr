import { Suspense } from "react";
import { ShoppingBag } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/types";
import { catalogService } from "@/services";
import {
  Breadcrumbs,
  HomeGridBackground,
  PageHeroBadge,
  SectionHeader,
} from "@/components/shared";
import { ShopCatalog } from "@/features/products/shop-catalog";
import { UiSkeleton } from "@/components/ui";

export default async function ShopPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const t = await getTranslations("shop");
  const tNav = await getTranslations("nav");
  const [products, categories] = await Promise.all([
    catalogService.getProducts(),
    catalogService.getCategories(),
  ]);

  return (
    <div className="relative bg-canvas">
      <HomeGridBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: tNav("home"), href: "/" },
            { label: tNav("shop") },
          ]}
        />
        <PageHeroBadge
          icon={<ShoppingBag className="h-3.5 w-3.5 text-brand-accent" />}
          label="تشكيلة فرع السوق والعطارة"
          className="mb-4"
        />
        <SectionHeader
          title={t("title")}
          subtitle={t("subtitle")}
          locale={locale}
          className="mb-8"
        />
        <Suspense fallback={<UiSkeleton className="h-96 w-full rounded-2xl" />}>
          <ShopCatalog initialProducts={products} categories={categories} />
        </Suspense>
      </div>
    </div>
  );
}
