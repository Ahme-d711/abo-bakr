"use client";

import * as React from "react";
import Image from "next/image";
import { Heart, LayoutDashboard, Menu, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { mainNavItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useStore } from "@/components/providers/app-providers";
import { UiSheet } from "@/components/ui";
import { ScrollProgressBar, ThemeSwitcher } from "@/components/shared";
import { CartDrawer } from "./cart-drawer";
import { cn } from "@/lib/utils/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const tBrand = useTranslations("brand");
  const { cartCount, favorites, isHydrated, setCartDrawerOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  const isHomePage = pathname === "/";
  const isTransparent = isHomePage && !isScrolled;

  React.useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <ScrollProgressBar />

      {/* Single-Row Header — Transparent over Hero at top of Home, frosted on scroll */}
      <header
        className={cn(
          "z-40 transition-all duration-300",
          isHomePage ? "fixed top-0 inset-x-0" : "sticky top-0",
          isTransparent
            ? "border-b border-transparent bg-transparent shadow-none"
            : "border-b border-border/80 bg-surface/92 backdrop-blur-lg shadow-sm"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between gap-3 lg:gap-6">
            {/* Mobile Menu + Official Logo */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label={t("menu")}
                className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/80 text-fg-primary backdrop-blur-md hover:bg-surface-subtle cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>

              <Link
                href="/"
                aria-label={tBrand("name")}
                className="flex items-center shrink-0 transition-opacity duration-200 hover:opacity-90"
              >
                <Image
                  src={siteConfig.logoLightPath}
                  alt={tBrand("name")}
                  width={230}
                  height={40}
                  priority
                  unoptimized
                  className="block dark:hidden h-8 sm:h-10 w-auto object-contain"
                />
                <Image
                  src={siteConfig.logoDarkPath}
                  alt={tBrand("name")}
                  width={230}
                  height={40}
                  priority
                  unoptimized
                  className="hidden dark:block h-8 sm:h-10 w-auto object-contain"
                />
              </Link>
            </div>

            {/* Center Navigation Links with Sliding Active Pill */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex flex-1 items-center justify-center"
            >
              <ul className="flex items-center gap-0.5 xl:gap-1">
                {mainNavItems.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <li key={item.key} className="relative">
                      <Link
                        href={item.href}
                        className={cn(
                          "relative inline-flex items-center whitespace-nowrap rounded-xl px-2.5 xl:px-3.5 py-2 text-sm font-semibold transition-colors",
                          isActive
                            ? "text-brand-primary"
                            : "text-fg-secondary hover:text-fg-primary"
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="activeNavPill"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 -z-10 rounded-xl bg-brand-primary-soft"
                          />
                        )}
                        {t(item.key)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* End Actions — Theme + Modern Favorites + Refined Glass Cart Button */}
            <div className="flex items-center gap-2 shrink-0">
              <ThemeSwitcher />
              {/* Favorites Button */}
              <Link
                href="/favorites"
                aria-label={t("favorites")}
                className={cn(
                  "group relative hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200",
                  pathname.startsWith("/favorites")
                    ? "border-brand-accent bg-brand-accent-soft/70 text-brand-accent"
                    : "border-border-default bg-surface/80 text-fg-secondary hover:border-brand-accent/60 hover:bg-brand-accent-soft/50 hover:text-brand-accent"
                )}
              >
                <Heart className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110" />
                {isHydrated && favorites.length > 0 && (
                  <motion.span
                    key={favorites.length}
                    initial={{ scale: 0.6 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -end-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-accent px-1 text-[10px] font-bold text-white shadow-xs"
                  >
                    {favorites.length}
                  </motion.span>
                )}
              </Link>

              {/* Modern Sleek Cart Button */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setCartDrawerOpen(true)}
                aria-label={t("cart")}
                className="group relative inline-flex h-10 items-center gap-2.5 rounded-full border border-brand-primary/35 bg-surface/85 ps-1.5 pe-3.5 text-fg-primary backdrop-blur-md shadow-xs transition-all duration-200 hover:border-brand-primary hover:bg-brand-primary-soft/70 hover:shadow-[0_6px_20px_-6px_color-mix(in_srgb,var(--brand-primary)_50%,transparent)] cursor-pointer"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary text-white transition-transform duration-200 group-hover:scale-105">
                  <ShoppingBag className="h-3.5 w-3.5" />
                </span>
                <span className="hidden sm:inline text-xs font-bold tracking-tight text-fg-primary">
                  {t("cart")}
                </span>
                <motion.span
                  key={isHydrated ? cartCount : 0}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 450, damping: 18 }}
                  className={cn(
                    "flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-extrabold tabular-nums transition-colors",
                    isHydrated && cartCount > 0
                      ? "bg-brand-accent text-white shadow-xs"
                      : "bg-surface-muted text-fg-secondary"
                  )}
                >
                  {isHydrated ? cartCount : 0}
                </motion.span>
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Sheet */}
      <UiSheet
        open={mobileMenuOpen}
        onOpenChange={setMobileMenuOpen}
        title={tBrand("name")}
        description={tBrand("tagline")}
        side="start"
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-fg-muted">{t("theme")}</span>
            <ThemeSwitcher variant="segmented" />
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {mainNavItems.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                    isActive
                      ? "bg-brand-primary-soft text-brand-primary"
                      : "text-fg-primary hover:bg-surface-subtle"
                  )}
                >
                  {t(item.key)}
                </Link>
              );
            })}
            <Link
              href="/favorites"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                pathname.startsWith("/favorites")
                  ? "bg-brand-accent-soft text-brand-accent"
                  : "text-fg-primary hover:bg-surface-subtle"
              )}
            >
              <span className="inline-flex items-center gap-2">
                <Heart className="h-4 w-4 text-brand-accent" />
                <span>{t("favorites")}</span>
              </span>
              {isHydrated && favorites.length > 0 && (
                <span className="rounded-full bg-brand-accent px-2 py-0.5 text-[11px] font-bold text-white">
                  {favorites.length}
                </span>
              )}
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex items-center gap-2 rounded-xl border border-border bg-surface-subtle px-4 py-3 text-sm font-semibold text-fg-primary"
            >
              <LayoutDashboard className="h-4 w-4 text-brand-primary" />
              <span>{t("admin")}</span>
            </Link>
          </nav>
        </div>
      </UiSheet>

      {/* Slide-over Cart Drawer */}
      <CartDrawer />
    </>
  );
}
