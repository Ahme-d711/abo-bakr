import type { Product } from "@/types";

/**
 * Extracts base weight in grams from a product's unitEn (e.g. "1 kg" -> 1000, "200 g" -> 200).
 * Returns null for non-weight products (e.g. "500 ml", "1 Liter", "Set of 4").
 */
export function parseBaseWeightGrams(product: Product): number | null {
  const unit = product.unitEn.trim().toLowerCase();
  const kgMatch = unit.match(/^(\d+(?:\.\d+)?)\s*kg$/);
  if (kgMatch) {
    return Math.round(parseFloat(kgMatch[1]) * 1000);
  }
  const gMatch = unit.match(/^(\d+(?:\.\d+)?)\s*g$/);
  if (gMatch) {
    return Math.round(parseFloat(gMatch[1]));
  }
  return null;
}

export function formatWeightAr(grams: number): string {
  if (grams >= 1000) {
    const kg = Number((grams / 1000).toFixed(2));
    return `${kg} كجم`;
  }
  return `${Math.round(grams)} جم`;
}

export function formatWeightEn(grams: number): string {
  if (grams >= 1000) {
    const kg = Number((grams / 1000).toFixed(2));
    return `${kg} kg`;
  }
  return `${Math.round(grams)} g`;
}

export function calculatePriceFromGrams(
  grams: number,
  basePrice: number,
  baseGrams: number
): number {
  if (grams <= 0 || baseGrams <= 0) return 0;
  return Math.max(1, Math.round((grams / baseGrams) * basePrice));
}

export function calculateGramsFromPrice(
  budgetEgp: number,
  basePrice: number,
  baseGrams: number
): number {
  if (budgetEgp <= 0 || basePrice <= 0) return 0;
  return Math.max(1, Math.round((budgetEgp / basePrice) * baseGrams));
}
