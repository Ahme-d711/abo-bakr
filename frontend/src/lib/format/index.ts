import { format } from "date-fns";
import { ar, enUS } from "date-fns/locale";
import type { Locale } from "@/types";

export function formatPrice(amount: number, locale: Locale): string {
  if (locale === "ar") {
    const formatted = new Intl.NumberFormat("ar-EG", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
    return `${formatted} ج.م`;
  }
  const formatted = new Intl.NumberFormat("en-EG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
  return `EGP ${formatted}`;
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG").format(value);
}

export function formatDate(isoDate: string, locale: Locale, pattern = "dd MMM yyyy"): string {
  try {
    return format(new Date(isoDate), pattern, {
      locale: locale === "ar" ? ar : enUS,
    });
  } catch {
    return isoDate;
  }
}

export function formatDateTime(isoDate: string, locale: Locale): string {
  return formatDate(isoDate, locale, "dd MMM yyyy • HH:mm");
}

export function getLocalizedField<T extends Record<string, unknown>>(
  obj: T,
  baseKey: string,
  locale: Locale
): string {
  const suffix = locale === "ar" ? "Ar" : "En";
  const value = obj[`${baseKey}${suffix}`];
  return typeof value === "string" ? value : "";
}
