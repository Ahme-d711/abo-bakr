export type BranchCode = "al-souq" | "al-atara";

export interface Branch {
  id: BranchCode;
  slug: BranchCode;
  nameAr: string;
  nameEn: string;
  taglineAr: string;
  taglineEn: string;
  descriptionAr: string;
  descriptionEn: string;
  addressAr: string;
  addressEn: string;
  phone: string;
  whatsapp: string;
  hoursAr: string;
  hoursEn: string;
  deliveryTimeAr: string;
  deliveryTimeEn: string;
  image: string;
  accentToken: "souq" | "atara";
  highlightsAr: string[];
  highlightsEn: string[];
  isActive: boolean;
}
