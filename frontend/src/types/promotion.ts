import type { BranchCode } from "./branch";

export interface Promotion {
  id: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  badgeAr: string;
  badgeEn: string;
  ctaAr: string;
  ctaEn: string;
  href: string;
  image: string;
  branchId: BranchCode | "all";
  isActive: boolean;
  placement: "hero_promo" | "mid_banner" | "seasonal" | "announcement";
  discountLabelAr?: string;
  discountLabelEn?: string;
}

export interface CustomerRecord {
  id: string;
  fullName: string;
  phone: string;
  city: string;
  area: string;
  preferredBranch: BranchCode;
  ordersCount: number;
  totalSpent: number;
  lastOrderAt: string;
}
