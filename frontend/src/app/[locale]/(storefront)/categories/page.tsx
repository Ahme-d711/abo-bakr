import { LayoutGrid } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/types";
import { catalogService } from "@/services";
import {
  Breadcrumbs,
  CategoryCard,
  HomeGridBackground,
  PageHeroBadge,
  SectionHeader,
  StaggerGrid,
  StaggerItem,
} from "@/components/shared";

export default async function CategoriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const t = await getTranslations("home");
  const tNav = await getTranslations("nav");
  const categories = await catalogService.getCategories();

  return (
    <div className="relative bg-canvas">
      <HomeGridBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: tNav("home"), href: "/" },
            { label: tNav("categories") },
          ]}
        />
        <PageHeroBadge
          icon={<LayoutGrid className="h-3.5 w-3.5 text-brand-accent" />}
          label="تصفح حسب القسم"
          className="mb-4"
        />
        <SectionHeader
          title={t("categoriesTitle")}
          subtitle={t("categoriesSubtitle")}
          locale={locale}
          className="mb-8"
        />
        <StaggerGrid
          staggerDelay={0.06}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {categories.map((category) => (
            <StaggerItem key={category.id} className="h-full">
              <CategoryCard category={category} locale={locale} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </div>
  );
}
