import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/types";
import { catalogService } from "@/services";
import {
  BranchCard,
  CategoryCard,
  HomeGridBackground,
  ProductGrid,
  PromotionalBanner,
  SectionHeader,
  StaggerGrid,
  StaggerItem,
} from "@/components/shared";
import { HeroSection } from "@/features/home/hero-section";
import { TrustStrip } from "@/features/home/trust-strip";
import { BrandStorySection } from "@/features/home/brand-story-section";
import { CustomerCareSection } from "@/features/home/customer-care-section";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const t = await getTranslations("home");

  const [branches, categories, featuredProducts, bestSellers, seasonalProducts, promotions] =
    await Promise.all([
      catalogService.getBranches(),
      catalogService.getCategories(),
      catalogService.getProducts({ featuredOnly: true }),
      catalogService.getProducts({ bestSellerOnly: true }),
      catalogService.getProducts({ seasonalOnly: true }),
      catalogService.getPromotions(),
    ]);

  const heritagePromo = promotions.find((p) => p.placement === "mid_banner") ?? promotions[0];
  const seasonalPromo = promotions.find((p) => p.placement === "seasonal") ?? promotions[0];

  return (
    <div className="relative flex flex-col bg-canvas">
      <HomeGridBackground />

      <div className="relative z-10 flex flex-col">
      {/* 1. Asymmetric Editorial Hero with Motion */}
      <HeroSection />

      {/* 2. Trust & Service Highlights */}
      <TrustStrip />

      {/* 3. Main Shopping Categories (Staggered Reveal) */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("categoriesEyebrow")}
          title={t("categoriesTitle")}
          subtitle={t("categoriesSubtitle")}
          actionLabel={t("viewAllCategories")}
          actionHref="/categories"
          locale={locale}
          className="mb-8"
        />
        <StaggerGrid
          staggerDelay={0.06}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6"
        >
          {categories.map((category) => (
            <StaggerItem key={category.id} className="h-full">
              <CategoryCard
                category={category}
                locale={locale}
                hideDescriptionOnMobile
                className="min-h-[185px] sm:min-h-[240px]"
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 4. Featured Products */}
      <section className="bg-surface-subtle/45 border-y border-border/70 py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t("featuredEyebrow")}
            title={t("featuredTitle")}
            subtitle={t("featuredSubtitle")}
            actionLabel={t("viewAllProducts")}
            actionHref="/shop"
            locale={locale}
            className="mb-8"
          />
          <ProductGrid products={featuredProducts.slice(0, 8)} columns={4} />
        </div>
      </section>

      {/* 5. Special Promotional Banner — Al Atara Heritage Spices */}
      {heritagePromo && (
        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <PromotionalBanner promotion={heritagePromo} locale={locale} />
        </section>
      )}

      {/* 6. Al Souq & Al Atara Dual Branch Showcase */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("branchesEyebrow")}
          title={t("branchesTitle")}
          subtitle={t("branchesSubtitle")}
          locale={locale}
          className="mb-8"
        />
        <StaggerGrid staggerDelay={0.12} className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {branches.map((branch) => (
            <StaggerItem key={branch.id} className="h-full">
              <BranchCard branch={branch} variant="showcase" />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 7. Best Sellers */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("bestsellersEyebrow")}
          title={t("bestsellersTitle")}
          subtitle={t("bestsellersSubtitle")}
          actionLabel={t("viewAllProducts")}
          actionHref="/shop?sort=bestseller"
          locale={locale}
          className="mb-8"
        />
        <ProductGrid products={bestSellers.slice(0, 4)} columns={4} />
      </section>

      {/* 8. Seasonal Collection + Banner */}
      <section className="bg-surface-subtle/45 border-y border-border/70 py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow={t("seasonalEyebrow")}
            title={t("seasonalTitle")}
            subtitle={t("seasonalSubtitle")}
            actionLabel={t("viewAllProducts")}
            actionHref="/shop?seasonal=true"
            locale={locale}
          />
          {seasonalPromo && (
            <PromotionalBanner promotion={seasonalPromo} locale={locale} />
          )}
          <ProductGrid products={seasonalProducts.slice(0, 4)} columns={4} />
        </div>
      </section>

      {/* 9. Brand Story */}
      <BrandStorySection />

      {/* 10. Customer Service / Contact */}
      <CustomerCareSection />
      </div>
    </div>
  );
}
