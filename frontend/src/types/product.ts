import type { BranchCode } from "./branch";

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface Product {
  id: string;
  sku: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  shortDescAr: string;
  shortDescEn: string;
  descriptionAr: string;
  descriptionEn: string;
  price: number; // Demo price in EGP
  compareAtPrice?: number;
  unitAr: string;
  unitEn: string;
  categoryId: string;
  branchIds: BranchCode[];
  image: string;
  gallery: string[];
  isFeatured: boolean;
  isBestSeller: boolean;
  isSeasonal?: boolean;
  isActive: boolean;
  stockStatus: StockStatus; // Demo availability only
  mockStockQty: number;
  demoRating: number;
  demoReviewCount: number;
  originAr?: string;
  originEn?: string;
}

export interface ProductFilterParams {
  branchId?: BranchCode | "all";
  categorySlug?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: "featured" | "price_asc" | "price_desc" | "newest" | "bestseller";
  featuredOnly?: boolean;
  bestSellerOnly?: boolean;
  seasonalOnly?: boolean;
}
