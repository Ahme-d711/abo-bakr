"use client";

import * as React from "react";
import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import type { BranchCode, OrderItem, Product } from "@/types";
import { clientStorage } from "@/lib/storage";
import { siteConfig } from "@/config/site";

export type SelectedBranch = BranchCode | "all";

export interface CustomWeightSelection {
  grams: number;
  price: number;
  unitAr: string;
  unitEn: string;
}

interface StoreContextValue {
  isHydrated: boolean;
  selectedBranch: SelectedBranch;
  setSelectedBranch: (branch: SelectedBranch) => void;
  cart: OrderItem[];
  cartCount: number;
  cartSubtotal: number;
  deliveryFee: number;
  cartTotal: number;
  addToCart: (
    product: Product,
    quantity?: number,
    customWeight?: CustomWeightSelection
  ) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  favorites: string[];
  toggleFavorite: (productId: string) => boolean;
  isFavorite: (productId: string) => boolean;
  isCartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
}

const StoreContext = React.createContext<StoreContextValue | null>(null);

const CART_KEY = "cart";
const FAVORITES_KEY = "favorites";
const BRANCH_KEY = "selected_branch";

const emptySubscribe = () => () => {};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const isHydrated = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [selectedBranch, setSelectedBranchState] = React.useState<SelectedBranch>(() =>
    clientStorage.get<SelectedBranch>(BRANCH_KEY, "all")
  );
  const [cart, setCart] = React.useState<OrderItem[]>(() =>
    clientStorage.get<OrderItem[]>(CART_KEY, [])
  );
  const [favorites, setFavorites] = React.useState<string[]>(() =>
    clientStorage.get<string[]>(FAVORITES_KEY, [])
  );
  const [isCartDrawerOpen, setCartDrawerOpen] = React.useState(false);

  const setSelectedBranch = React.useCallback((branch: SelectedBranch) => {
    setSelectedBranchState(branch);
    clientStorage.set(BRANCH_KEY, branch);
  }, []);

  const addToCart = React.useCallback(
    (product: Product, quantity = 1, customWeight?: CustomWeightSelection) => {
      const lineId = customWeight
        ? `${product.id}__${customWeight.grams}g`
        : product.id;
      const linePrice = customWeight ? customWeight.price : product.price;
      const lineUnitAr = customWeight ? customWeight.unitAr : product.unitAr;
      const lineUnitEn = customWeight ? customWeight.unitEn : product.unitEn;

      setCart((prev) => {
        const existing = prev.find((item) => item.productId === lineId);
        let next: OrderItem[];
        if (existing) {
          next = prev.map((item) =>
            item.productId === lineId
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          next = [
            ...prev,
            {
              productId: lineId,
              sku: product.sku,
              slug: product.slug,
              nameAr: product.nameAr,
              nameEn: product.nameEn,
              unitAr: lineUnitAr,
              unitEn: lineUnitEn,
              image: product.image,
              price: linePrice,
              quantity,
            },
          ];
        }
        clientStorage.set(CART_KEY, next);
        return next;
      });
    },
    []
  );

  const updateCartQuantity = React.useCallback((productId: string, quantity: number) => {
    setCart((prev) => {
      const next =
        quantity <= 0
          ? prev.filter((item) => item.productId !== productId)
          : prev.map((item) =>
              item.productId === productId ? { ...item, quantity } : item
            );
      clientStorage.set(CART_KEY, next);
      return next;
    });
  }, []);

  const removeFromCart = React.useCallback((productId: string) => {
    setCart((prev) => {
      const next = prev.filter((item) => item.productId !== productId);
      clientStorage.set(CART_KEY, next);
      return next;
    });
  }, []);

  const clearCart = React.useCallback(() => {
    setCart([]);
    clientStorage.set(CART_KEY, []);
  }, []);

  const toggleFavorite = React.useCallback((productId: string) => {
    let added = false;
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      added = !exists;
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      clientStorage.set(FAVORITES_KEY, next);
      return next;
    });
    return added;
  }, []);

  const isFavorite = React.useCallback(
    (productId: string) => favorites.includes(productId),
    [favorites]
  );

  const cartCount = React.useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = React.useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const deliveryFee =
    cartSubtotal === 0
      ? 0
      : cartSubtotal >= siteConfig.freeDeliveryThreshold
      ? 0
      : siteConfig.deliveryFee;

  const cartTotal = cartSubtotal + deliveryFee;

  const value = React.useMemo<StoreContextValue>(
    () => ({
      isHydrated,
      selectedBranch,
      setSelectedBranch,
      cart,
      cartCount,
      cartSubtotal,
      deliveryFee,
      cartTotal,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      favorites,
      toggleFavorite,
      isFavorite,
      isCartDrawerOpen,
      setCartDrawerOpen,
    }),
    [
      isHydrated,
      selectedBranch,
      setSelectedBranch,
      cart,
      cartCount,
      cartSubtotal,
      deliveryFee,
      cartTotal,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      favorites,
      toggleFavorite,
      isFavorite,
      isCartDrawerOpen,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = React.useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}

export function AppProviders({
  children,
}: {
  children: React.ReactNode;
  locale?: "ar" | "en";
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">
        <StoreProvider>
          {children}
          <Toaster position="bottom-left" dir="rtl" richColors />
        </StoreProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
