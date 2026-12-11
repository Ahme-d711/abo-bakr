"use client";

import * as React from "react";
import { Check, ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import type { Product } from "@/types";
import { useStore } from "@/components/providers/app-providers";
import { UiButton, type UiButtonProps } from "@/components/ui";

export interface AddToCartButtonProps extends Omit<UiButtonProps, "onClick"> {
  product: Product;
  quantity?: number;
  openDrawerOnAdd?: boolean;
}

export function AddToCartButton({
  product,
  quantity = 1,
  openDrawerOnAdd = false,
  className,
  size = "sm",
  variant = "primary",
  ...props
}: AddToCartButtonProps) {
  const t = useTranslations("product");
  const { addToCart, setCartDrawerOpen } = useStore();
  const [justAdded, setJustAdded] = React.useState(false);

  const isOutOfStock = product.stockStatus === "out_of_stock";

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    addToCart(product, quantity);
    setJustAdded(true);
    toast.success(t("addedToCart"));
    if (openDrawerOnAdd) {
      setCartDrawerOpen(true);
    }
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <UiButton
      type="button"
      onClick={handleAdd}
      disabled={isOutOfStock}
      variant={justAdded ? "accent" : variant}
      size={size}
      className={className}
      {...props}
    >
      {justAdded ? (
        <>
          <Check className="h-4 w-4 shrink-0" />
          <span>{t("addedToCart")}</span>
        </>
      ) : (
        <>
          <ShoppingBag className="h-4 w-4 shrink-0" />
          <span>{isOutOfStock ? t("outOfStock") : t("addToCart")}</span>
        </>
      )}
    </UiButton>
  );
}
