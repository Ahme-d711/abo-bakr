import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/types";
import { catalogService } from "@/services";
import { LayoutGrid } from "lucide-react";
import { Breadcrumbs, HomeGridBackground, PageHeroBadge } from "@/components/shared";
import { ShopCatalog } from "@/features/products/shop-catalog";
import { UiSkeleton } from "@/components/ui";

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const [category, categories, products] = await Promise.all([
    catalogService.getCategoryBySlug(slug),
    catalogService.getCategories(),
    catalogService.getProducts({ categorySlug: slug }),
  ]);

  if (!category) {
    notFound();
  }

  const tNav = await getTranslations("nav");
  const name = locale === "ar" ? category.nameAr : category.nameEn;
  const description = locale === "ar" ? category.descriptionAr : category.descriptionEn;

  return (
    <div className="relative bg-canvas">
      <HomeGridBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: tNav("home"), href: "/" },
            { label: tNav("categories"), href: "/categories" },
            { label: name },
          ]}
        />

        <PageHeroBadge
          icon={<LayoutGrid className="h-3.5 w-3.5 text-brand-accent" />}
          label={`قسم ${name}`}
          className="mb-4"
        />

      {/* Category Hero Header */}
      <div className="mb-10 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-3">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-fg-primary">{name}</h1>
          <p className="text-sm sm:text-base text-fg-secondary max-w-2xl leading-relaxed">
            {description}
          </p>
        </div>
        <div className="relative aspect-[16/10] lg:aspect-[4/3] w-full overflow-hidden rounded-2xl lg:col-span-4">
          <Image
            src={category.image}
            alt={name}
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
      </div>

      <Suspense fallback={<UiSkeleton className="h-96 w-full rounded-2xl" />}>
        <ShopCatalog
          initialProducts={products}
          categories={categories}
          lockedCategorySlug={category.slug}
        />
      </Suspense>
      </div>
    </div>
  );
}
