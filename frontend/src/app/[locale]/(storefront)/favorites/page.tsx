import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/types";
import { catalogService } from "@/services";
import { Breadcrumbs, HomeGridBackground, PageHeroBadge } from "@/components/shared";
import { Heart } from "lucide-react";
import { FavoritesView } from "@/features/products/favorites-view";

export const metadata: Metadata = {
  title: "المفضلة",
};

export default async function FavoritesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const tNav = await getTranslations("nav");
  const [allProducts, featuredProducts] = await Promise.all([
    catalogService.getProducts(),
    catalogService.getProducts({ featuredOnly: true }),
  ]);

  return (
    <div className="relative bg-canvas">
      <HomeGridBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: tNav("home"), href: "/" },
            { label: tNav("favorites") },
          ]}
        />
        <PageHeroBadge
          icon={<Heart className="h-3.5 w-3.5 text-brand-accent fill-current" />}
          label="مختاراتك المحفوظة"
          className="mb-4"
        />
        <FavoritesView
          allProducts={allProducts}
          suggestedProducts={featuredProducts.slice(0, 4)}
        />
      </div>
    </div>
  );
}
