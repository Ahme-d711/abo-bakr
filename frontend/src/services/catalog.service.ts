import type { Branch, BranchCode, Category, Product, ProductFilterParams, Promotion } from "@/types";
import { mockBranches } from "@/mocks/branches";
import { mockCategories } from "@/mocks/categories";
import { mockProducts } from "@/mocks/products";
import { mockPromotions } from "@/mocks/promotions";

export interface CatalogService {
  getBranches(): Promise<Branch[]>;
  getBranchById(id: BranchCode): Promise<Branch | null>;
  getCategories(branchId?: BranchCode | "all"): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | null>;
  getProducts(filters?: ProductFilterParams): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | null>;
  getRelatedProducts(product: Product, limit?: number): Promise<Product[]>;
  getPromotions(placement?: Promotion["placement"]): Promise<Promotion[]>;
}

export class MockCatalogService implements CatalogService {
  async getBranches(): Promise<Branch[]> {
    return mockBranches.filter((b) => b.isActive);
  }

  async getBranchById(id: BranchCode): Promise<Branch | null> {
    return mockBranches.find((b) => b.id === id) ?? null;
  }

  async getCategories(branchId?: BranchCode | "all"): Promise<Category[]> {
    const sorted = [...mockCategories].sort((a, b) => a.sortOrder - b.sortOrder);
    if (!branchId || branchId === "all") return sorted;
    return sorted.filter((c) => c.branchIds.includes(branchId));
  }

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    return mockCategories.find((c) => c.slug === slug) ?? null;
  }

  async getProducts(filters?: ProductFilterParams): Promise<Product[]> {
    let items = mockProducts.filter((p) => p.isActive);

    if (filters?.branchId && filters.branchId !== "all") {
      items = items.filter((p) => p.branchIds.includes(filters.branchId as BranchCode));
    }

    if (filters?.categorySlug && filters.categorySlug !== "all") {
      const cat = mockCategories.find((c) => c.slug === filters.categorySlug);
      if (cat) {
        items = items.filter((p) => p.categoryId === cat.id);
      } else {
        items = items.filter((p) => p.categoryId === filters.categorySlug);
      }
    }

    if (filters?.featuredOnly) {
      items = items.filter((p) => p.isFeatured);
    }

    if (filters?.bestSellerOnly) {
      items = items.filter((p) => p.isBestSeller);
    }

    if (filters?.seasonalOnly) {
      items = items.filter((p) => p.isSeasonal);
    }

    if (filters?.search && filters.search.trim().length > 0) {
      const q = filters.search.trim().toLowerCase();
      items = items.filter(
        (p) =>
          p.nameAr.toLowerCase().includes(q) ||
          p.nameEn.toLowerCase().includes(q) ||
          p.shortDescAr.toLowerCase().includes(q) ||
          p.shortDescEn.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      );
    }

    if (typeof filters?.minPrice === "number") {
      items = items.filter((p) => p.price >= filters.minPrice!);
    }

    if (typeof filters?.maxPrice === "number") {
      items = items.filter((p) => p.price <= filters.maxPrice!);
    }

    switch (filters?.sortBy) {
      case "price_asc":
        items = [...items].sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        items = [...items].sort((a, b) => b.price - a.price);
        break;
      case "bestseller":
        items = [...items].sort(
          (a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.demoReviewCount - a.demoReviewCount
        );
        break;
      case "newest":
        items = [...items].reverse();
        break;
      case "featured":
      default:
        items = [...items].sort(
          (a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.demoRating - a.demoRating
        );
        break;
    }

    return items;
  }

  async getProductBySlug(slug: string): Promise<Product | null> {
    return mockProducts.find((p) => p.slug === slug) ?? null;
  }

  async getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
    const sameCategory = mockProducts.filter(
      (p) => p.id !== product.id && p.isActive && p.categoryId === product.categoryId
    );
    if (sameCategory.length >= limit) {
      return sameCategory.slice(0, limit);
    }
    const others = mockProducts.filter(
      (p) =>
        p.id !== product.id &&
        p.isActive &&
        p.categoryId !== product.categoryId &&
        p.branchIds.some((b) => product.branchIds.includes(b))
    );
    return [...sameCategory, ...others].slice(0, limit);
  }

  async getPromotions(placement?: Promotion["placement"]): Promise<Promotion[]> {
    const active = mockPromotions.filter((p) => p.isActive);
    if (!placement) return active;
    return active.filter((p) => p.placement === placement);
  }
}

export const catalogService: CatalogService = new MockCatalogService();
