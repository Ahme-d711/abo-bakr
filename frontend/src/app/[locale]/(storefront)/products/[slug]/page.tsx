import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/types";
import { catalogService } from "@/services";
import { Breadcrumbs, ProductGrid, SectionHeader } from "@/components/shared";
import { ProductDetailView } from "@/features/products/product-detail-view";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = await catalogService.getProductBySlug(slug);
  if (!product) return {};
  const isAr = locale === "ar";
  return {
    title: isAr ? product.nameAr : product.nameEn,
    description: isAr ? product.shortDescAr : product.shortDescEn,
    openGraph: {
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const product = await catalogService.getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const [categories, relatedProducts] = await Promise.all([
    catalogService.getCategories(),
    catalogService.getRelatedProducts(product, 4),
  ]);
  const category = categories.find((c) => c.id === product.categoryId) ?? null;

  const tNav = await getTranslations("nav");
  const tProd = await getTranslations("product");

  const productName = locale === "ar" ? product.nameAr : product.nameEn;
  const categoryName = category
    ? locale === "ar"
      ? category.nameAr
      : category.nameEn
    : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs
        locale={locale}
        items={[
          { label: tNav("home"), href: "/" },
          { label: tNav("shop"), href: "/shop" },
          ...(category && categoryName
            ? [{ label: categoryName, href: `/categories/${category.slug}` }]
            : []),
          { label: productName },
        ]}
      />

      <ProductDetailView product={product} category={category} />

      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-border">
          <SectionHeader
            title={tProd("relatedProducts")}
            locale={locale}
            className="mb-8"
          />
          <ProductGrid products={relatedProducts} columns={4} />
        </section>
      )}
    </div>
  );
}
