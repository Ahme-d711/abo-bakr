import type { BranchCode } from "./branch";

export interface Category {
  id: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  image: string;
  branchIds: BranchCode[];
  productCount: number;
  featured: boolean;
  sortOrder: number;
}
