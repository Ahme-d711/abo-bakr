"use client";

import { Globe } from "lucide-react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/types";
import { cn } from "@/lib/utils/cn";

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const targetLocale: Locale = locale === "ar" ? "en" : "ar";

  const handleSwitch = () => {
    router.replace(pathname, { locale: targetLocale });
  };

  return (
    <button
      type="button"
      onClick={handleSwitch}
      aria-label={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-bold text-fg-primary hover:bg-surface-subtle transition-colors cursor-pointer",
        className
      )}
    >
      <Globe className="h-3.5 w-3.5 text-brand-primary" />
      <span>{locale === "ar" ? "EN" : "العربية"}</span>
    </button>
  );
}
