"use client";

import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { useStore } from "@/components/providers/app-providers";
import { cn } from "@/lib/utils/cn";

export interface FavoriteButtonProps {
  productId: string;
  className?: string;
  size?: "sm" | "md";
}

export function FavoriteButton({
  productId,
  className,
  size = "sm",
}: FavoriteButtonProps) {
  const t = useTranslations("product");
  const { isFavorite, toggleFavorite, isHydrated } = useStore();
  const active = isHydrated && isFavorite(productId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleFavorite(productId);
    toast.success(added ? t("favoriteAdded") : t("favoriteRemoved"));
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={active ? t("favoriteRemoved") : t("favoriteAdded")}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center justify-center rounded-full border border-border bg-surface/90 backdrop-blur-xs transition-all cursor-pointer",
        "hover:border-brand-accent hover:text-brand-accent",
        active ? "text-brand-accent border-brand-accent/40 bg-brand-accent-soft/80" : "text-fg-secondary",
        size === "sm" ? "h-8 w-8" : "h-10 w-10",
        className
      )}
    >
      <Heart className={cn(size === "sm" ? "h-4 w-4" : "h-5 w-5", active && "fill-current")} />
    </button>
  );
}
