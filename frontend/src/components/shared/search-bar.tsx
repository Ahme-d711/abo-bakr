"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface SearchBarProps {
  defaultValue?: string;
  onSearch?: (query: string) => void;
  className?: string;
}

export function SearchBar({ defaultValue = "", onSearch, className }: SearchBarProps) {
  const t = useTranslations("nav");
  const router = useRouter();
  const [query, setQuery] = React.useState(defaultValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (onSearch) {
      onSearch(trimmed);
    } else {
      router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
    }
  };

  return (
    <form onSubmit={handleSubmit} className={cn("relative flex w-full items-center", className)}>
      <Search className="pointer-events-none absolute start-3.5 h-4 w-4 text-fg-muted" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t("searchPlaceholder")}
        aria-label={t("searchPlaceholder")}
        className="h-10 w-full rounded-xl border border-border-default bg-surface-subtle/70 ps-10 pe-9 text-sm text-fg-primary placeholder:text-fg-muted transition-colors focus:border-brand-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-ring/30"
      />
      {query && (
        <button
          type="button"
          onClick={() => {
            setQuery("");
            onSearch?.("");
          }}
          aria-label="Clear search"
          className="absolute end-2.5 flex h-6 w-6 items-center justify-center rounded-md text-fg-muted hover:text-fg-primary cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </form>
  );
}
