"use client";

import * as React from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import type { BranchCode, Category, Locale, Product } from "@/types";
import { useStore } from "@/components/providers/app-providers";
import {
  UiBadge,
  UiButton,
  UiDropdownSelect,
  UiEmptyState,
  UiInput,
  UiSheet,
} from "@/components/ui";
import { ProductGrid, SearchBar } from "@/components/shared";
import { cn } from "@/lib/utils/cn";

export interface ShopCatalogProps {
  initialProducts: Product[];
  categories: Category[];
  lockedCategorySlug?: string;
}

const PAGE_SIZE = 12;

export function ShopCatalog({
  initialProducts,
  categories,
  lockedCategorySlug,
}: ShopCatalogProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("shop");
  const tBranch = useTranslations("branches");
  const tNav = useTranslations("nav");
  const searchParams = useSearchParams();
  const { selectedBranch, setSelectedBranch, favorites, isHydrated } = useStore();

  const urlBranch = searchParams.get("branch") as BranchCode | null;
  const urlQuery = searchParams.get("q") ?? "";
  const urlSort = searchParams.get("sort") ?? "featured";
  const urlSeasonal = searchParams.get("seasonal") === "true";
  const urlFavorites = searchParams.get("favorites") === "true";

  const [search, setSearch] = React.useState(urlQuery);
  const [categorySlug, setCategorySlug] = React.useState<string>(
    lockedCategorySlug ?? "all"
  );
  const [branchFilter, setBranchFilter] = React.useState<BranchCode | "all">(
    urlBranch ?? selectedBranch
  );
  const [minPrice, setMinPrice] = React.useState<string>("");
  const [maxPrice, setMaxPrice] = React.useState<string>("");
  const [sortBy, setSortBy] = React.useState<string>(urlSort);
  const [seasonalOnly, setSeasonalOnly] = React.useState<boolean>(urlSeasonal);
  const [favoritesOnly, setFavoritesOnly] = React.useState<boolean>(urlFavorites);
  const [visibleCount, setVisibleCount] = React.useState<number>(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);

  const [prevUrlQuery, setPrevUrlQuery] = React.useState(urlQuery);
  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setSearch(urlQuery);
  }

  const [prevUrlBranch, setPrevUrlBranch] = React.useState(urlBranch);
  if (urlBranch !== prevUrlBranch) {
    setPrevUrlBranch(urlBranch);
    if (urlBranch === "al-souq" || urlBranch === "al-atara") {
      setBranchFilter(urlBranch);
    }
  }

  const filteredProducts = React.useMemo(() => {
    let list = [...initialProducts];

    if (branchFilter !== "all") {
      list = list.filter((p) => p.branchIds.includes(branchFilter));
    }

    if (categorySlug !== "all") {
      const cat = categories.find((c) => c.slug === categorySlug);
      if (cat) {
        list = list.filter((p) => p.categoryId === cat.id);
      }
    }

    if (seasonalOnly) {
      list = list.filter((p) => p.isSeasonal);
    }

    if (favoritesOnly && isHydrated) {
      list = list.filter((p) => favorites.includes(p.id));
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.nameAr.toLowerCase().includes(q) ||
          p.nameEn.toLowerCase().includes(q) ||
          p.shortDescAr.toLowerCase().includes(q) ||
          p.shortDescEn.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      );
    }

    const min = minPrice ? Number(minPrice) : null;
    const max = maxPrice ? Number(maxPrice) : null;
    if (min !== null && !Number.isNaN(min)) {
      list = list.filter((p) => p.price >= min);
    }
    if (max !== null && !Number.isNaN(max)) {
      list = list.filter((p) => p.price <= max);
    }

    switch (sortBy) {
      case "price_asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "bestseller":
        list.sort(
          (a, b) =>
            Number(b.isBestSeller) - Number(a.isBestSeller) ||
            b.demoReviewCount - a.demoReviewCount
        );
        break;
      case "newest":
        list.reverse();
        break;
      case "featured":
      default:
        list.sort(
          (a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.demoRating - a.demoRating
        );
        break;
    }

    return list;
  }, [
    initialProducts,
    branchFilter,
    categorySlug,
    categories,
    seasonalOnly,
    favoritesOnly,
    isHydrated,
    favorites,
    search,
    minPrice,
    maxPrice,
    sortBy,
  ]);

  const handleReset = () => {
    setSearch("");
    if (!lockedCategorySlug) setCategorySlug("all");
    setBranchFilter("all");
    setSelectedBranch("all");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("featured");
    setSeasonalOnly(false);
    setFavoritesOnly(false);
    setVisibleCount(PAGE_SIZE);
  };

  const hasActiveFilters =
    search.trim().length > 0 ||
    (!lockedCategorySlug && categorySlug !== "all") ||
    branchFilter !== "all" ||
    minPrice !== "" ||
    maxPrice !== "" ||
    seasonalOnly ||
    favoritesOnly;

  const FilterPanel = (
    <div className="space-y-6">
      {/* Branch filter */}
      <div>
        <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-fg-muted">
          {t("branch")}
        </h3>
        <div className="flex flex-col gap-1.5">
          {(["all", "al-souq", "al-atara"] as const).map((b) => {
            const active = branchFilter === b;
            return (
              <button
                key={b}
                type="button"
                onClick={() => {
                  setBranchFilter(b);
                  setSelectedBranch(b);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors cursor-pointer text-start",
                  active
                    ? "bg-brand-primary text-brand-primary-fg"
                    : "bg-surface-subtle text-fg-primary hover:bg-surface-muted"
                )}
              >
                <span>{b === "all" ? tNav("allBranches") : tBranch(`${b}.name`)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category filter */}
      {!lockedCategorySlug && (
        <div>
          <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-fg-muted">
            {t("category")}
          </h3>
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => {
                setCategorySlug("all");
                setVisibleCount(PAGE_SIZE);
              }}
              className={cn(
                "rounded-xl px-3.5 py-2 text-sm font-medium transition-colors text-start cursor-pointer",
                categorySlug === "all"
                  ? "bg-brand-primary-soft text-brand-primary font-bold"
                  : "text-fg-secondary hover:bg-surface-subtle hover:text-fg-primary"
              )}
            >
              {t("allCategories")}
            </button>
            {categories.map((cat) => {
              const active = categorySlug === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategorySlug(cat.slug);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium transition-colors text-start cursor-pointer",
                    active
                      ? "bg-brand-primary-soft text-brand-primary font-bold"
                      : "text-fg-secondary hover:bg-surface-subtle hover:text-fg-primary"
                  )}
                >
                  <span className="truncate">
                    {locale === "ar" ? cat.nameAr : cat.nameEn}
                  </span>
                  <span className="text-xs text-fg-muted">{cat.productCount}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Price range */}
      <div>
        <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-fg-muted">
          {t("priceRange")}
        </h3>
        <div className="grid grid-cols-2 gap-2.5">
          <UiInput
            type="number"
            min={0}
            placeholder={t("minPrice")}
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
          <UiInput
            type="number"
            min={0}
            placeholder={t("maxPrice")}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      {/* Quick toggles */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSeasonalOnly((v) => !v)}
          className={cn(
            "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
            seasonalOnly
              ? "border-brand-accent bg-brand-accent text-brand-accent-fg"
              : "border-border bg-surface text-fg-secondary hover:border-border-strong"
          )}
        >
          {locale === "ar" ? "مختارات الموسم" : "Seasonal Picks"}
        </button>
        <button
          type="button"
          onClick={() => setFavoritesOnly((v) => !v)}
          className={cn(
            "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
            favoritesOnly
              ? "border-brand-accent bg-brand-accent text-brand-accent-fg"
              : "border-border bg-surface text-fg-secondary hover:border-border-strong"
          )}
        >
          {tNav("favorites")}
        </button>
      </div>

      {hasActiveFilters && (
        <UiButton variant="outline" size="sm" onClick={handleReset} className="w-full">
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{t("clearFilters")}</span>
        </UiButton>
      )}
    </div>
  );

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Desktop Sidebar Filters */}
      <aside className="hidden lg:block lg:col-span-3">
        <div className="sticky top-24 rounded-2xl border border-border bg-surface p-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-base font-bold text-fg-primary">{t("filters")}</h2>
            {hasActiveFilters && (
              <UiBadge variant="accent">{filteredProducts.length}</UiBadge>
            )}
          </div>
          {FilterPanel}
        </div>
      </aside>

      {/* Main Catalog Area */}
      <div className="lg:col-span-9 space-y-6">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 items-center gap-2.5">
            <UiButton
              variant="outline"
              size="md"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden shrink-0"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>{t("filters")}</span>
            </UiButton>
            <SearchBar
              defaultValue={search}
              onSearch={(val) => {
                setSearch(val);
                setVisibleCount(PAGE_SIZE);
              }}
              className="flex-1"
            />
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end shrink-0">
            <span className="text-xs font-medium text-fg-muted whitespace-nowrap">
              {t("resultsCount", { count: filteredProducts.length })}
            </span>
            <UiDropdownSelect
              value={sortBy}
              onValueChange={setSortBy}
              ariaLabel={t("sortBy")}
              className="w-48"
              options={[
                { value: "featured", label: t("sortFeatured") },
                { value: "bestseller", label: t("sortBestseller") },
                { value: "price_asc", label: t("sortPriceAsc") },
                { value: "price_desc", label: t("sortPriceDesc") },
                { value: "newest", label: t("sortNewest") },
              ]}
            />
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {visibleProducts.length === 0 ? (
          <UiEmptyState
            title={t("noResultsTitle")}
            description={t("noResultsDesc")}
            action={
              <UiButton onClick={handleReset} variant="primary" size="md">
                <RotateCcw className="h-4 w-4" />
                <span>{t("clearFilters")}</span>
              </UiButton>
            }
          />
        ) : (
          <>
            <ProductGrid products={visibleProducts} columns={3} />

            {visibleProducts.length < filteredProducts.length && (
              <div className="flex flex-col items-center gap-3 pt-4">
                <p className="text-xs text-fg-muted">
                  {t("showingOf", {
                    shown: visibleProducts.length,
                    total: filteredProducts.length,
                  })}
                </p>
                <UiButton
                  variant="outline"
                  size="lg"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                >
                  {t("loadMore")}
                </UiButton>
              </div>
            )}
          </>
        )}
      </div>

      {/* Mobile Filters Sheet */}
      <UiSheet
        open={mobileFiltersOpen}
        onOpenChange={setMobileFiltersOpen}
        title={t("filters")}
        side="start"
      >
        {FilterPanel}
      </UiSheet>
    </div>
  );
}
