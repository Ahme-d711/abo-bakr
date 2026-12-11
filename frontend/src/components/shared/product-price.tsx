import { formatPrice } from "@/lib/format";
import type { Locale } from "@/types";
import { cn } from "@/lib/utils/cn";

export interface ProductPriceProps {
  price: number;
  compareAtPrice?: number;
  locale: Locale;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ProductPrice({
  price,
  compareAtPrice,
  locale,
  size = "md",
  className,
}: ProductPriceProps) {
  const hasDiscount = typeof compareAtPrice === "number" && compareAtPrice > price;

  return (
    <div className={cn("flex items-baseline gap-2 flex-wrap", className)}>
      <span
        className={cn(
          "font-bold text-brand-primary tracking-tight",
          size === "sm" && "text-sm",
          size === "md" && "text-base",
          size === "lg" && "text-2xl"
        )}
      >
        {formatPrice(price, locale)}
      </span>
      {hasDiscount && (
        <span
          className={cn(
            "line-through text-fg-muted",
            size === "sm" && "text-xs",
            size === "md" && "text-xs",
            size === "lg" && "text-base"
          )}
        >
          {formatPrice(compareAtPrice, locale)}
        </span>
      )}
    </div>
  );
}
