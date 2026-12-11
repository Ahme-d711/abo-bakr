"use client";

import * as React from "react";
import Image from "next/image";
import {
  Heart,
  Home,
  Info,
  LayoutGrid,
  Menu,
  PackageSearch,
  Phone,
  ShoppingBag,
  Store,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { mainNavItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useStore } from "@/components/providers/app-providers";
import { ScrollProgressBar, ThemeSwitcher } from "@/components/shared";
import { smoothEase } from "@/components/shared/motion-primitives";
import { CartDrawer } from "./cart-drawer";
import { cn } from "@/lib/utils/cn";

const mobileNavIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home,
  shop: ShoppingBag,
  categories: LayoutGrid,
  branches: Store,
  trackOrder: PackageSearch,
  about: Info,
  contact: Phone,
};

export function SiteHeader() {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const tBrand = useTranslations("brand");
  const { cartCount, favorites, isHydrated, setCartDrawerOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <>
      <ScrollProgressBar />

      {/* Single-Row Sticky Header — Seamless Warm Frosted Canvas Surface */}
      <header className="sticky top-0 z-40 bg-canvas/88 backdrop-blur-xl transition-colors duration-300">
        {/* Subtle bottom botanical gradient hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between gap-3 lg:gap-6">
            {/* Start (Right in RTL): Official Horizontal Logo */}
            <Link
              href="/"
              aria-label={tBrand("name")}
              onClick={() => setMobileMenuOpen(false)}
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

            {/* Center Navigation Links with Sliding Active Pill (Desktop) */}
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

            {/* End (Left in RTL): Theme + Favorites + Cart + Mobile Menu Icon */}
            <div className="flex items-center gap-2 shrink-0">
              <ThemeSwitcher className="hidden sm:inline-flex" />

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

              {/* Circular Cart Button */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCartDrawerOpen(true);
                }}
                aria-label={t("cart")}
                className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-default bg-surface/80 text-fg-secondary backdrop-blur-md transition-all duration-200 hover:border-brand-primary/60 hover:bg-brand-primary-soft/50 hover:text-brand-primary cursor-pointer"
              >
                <ShoppingBag className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110" />
                {isHydrated && cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.6 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 450, damping: 18 }}
                    className="absolute -top-1 -end-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-accent px-1 text-[10px] font-bold text-white shadow-xs tabular-nums"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.button>

              {/* Mobile Menu Toggle Button (on the Left / End side) */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={t("menu")}
                aria-expanded={mobileMenuOpen}
                className={cn(
                  "inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 cursor-pointer",
                  mobileMenuOpen
                    ? "border-brand-primary bg-brand-primary text-brand-primary-fg shadow-sm"
                    : "border-border-default bg-surface/80 text-fg-primary hover:border-brand-primary/60"
                )}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileMenuOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <X className="h-5 w-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Menu className="h-5 w-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Smooth Top-Down Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              {/* Soft Blurred Backdrop */}
              <motion.div
                key="mobile-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-x-0 top-16 sm:top-20 bottom-0 z-30 bg-black/45 backdrop-blur-xs lg:hidden"
              />

              {/* Sliding Dropdown Panel */}
              <motion.div
                key="mobile-dropdown"
                initial={{ opacity: 0, y: -16, scaleY: 0.96 }}
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                exit={{ opacity: 0, y: -14, scaleY: 0.96 }}
                transition={{ duration: 0.28, ease: smoothEase }}
                style={{ transformOrigin: "top" }}
                className="absolute inset-x-0 top-full z-40 px-3 pt-2 pb-4 lg:hidden"
              >
                <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-border-default bg-surface-elevated/98 p-4 shadow-2xl backdrop-blur-xl space-y-4">
                  {/* 2-Column Organized Navigation Grid */}
                  <nav
                    aria-label="Mobile navigation"
                    className="grid grid-cols-2 gap-2"
                  >
                    {mainNavItems.map((item, idx) => {
                      const Icon = mobileNavIcons[item.key] ?? Home;
                      const isActive =
                        item.href === "/"
                          ? pathname === "/"
                          : pathname.startsWith(item.href);

                      return (
                        <motion.div
                          key={item.key}
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.24,
                            delay: idx * 0.03,
                            ease: smoothEase,
                          }}
                        >
                          <Link
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={cn(
                              "flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-sm font-bold transition-all",
                              isActive
                                ? "border-brand-primary/40 bg-brand-primary-soft text-brand-primary shadow-xs"
                                : "border-border/70 bg-surface text-fg-primary hover:border-brand-primary/35 hover:bg-surface-subtle"
                            )}
                          >
                            <span
                              className={cn(
                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                                isActive
                                  ? "bg-brand-primary text-brand-primary-fg"
                                  : "bg-surface-subtle text-brand-primary"
                              )}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                            <span className="truncate">{t(item.key)}</span>
                          </Link>
                        </motion.div>
                      );
                    })}

                    {/* Favorites Tile */}
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.24,
                        delay: mainNavItems.length * 0.03,
                        ease: smoothEase,
                      }}
                    >
                      <Link
                        href="/favorites"
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-3 text-sm font-bold transition-all",
                          pathname.startsWith("/favorites")
                            ? "border-brand-accent/40 bg-brand-accent-soft text-brand-accent"
                            : "border-border/70 bg-surface text-fg-primary hover:border-brand-accent/40"
                        )}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-accent-soft text-brand-accent">
                            <Heart className="h-4 w-4" />
                          </span>
                          <span className="truncate">{t("favorites")}</span>
                        </span>
                        {isHydrated && favorites.length > 0 && (
                          <span className="rounded-full bg-brand-accent px-2 py-0.5 text-[11px] font-extrabold text-white">
                            {favorites.length}
                          </span>
                        )}
                      </Link>
                    </motion.div>
                  </nav>

                  {/* Bottom Bar: Theme Switcher */}
                  <div className="flex items-center justify-between gap-3 border-t border-border pt-3.5">
                    <span className="text-xs font-bold text-fg-muted">{t("theme")}</span>
                    <ThemeSwitcher variant="segmented" />
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      {/* Slide-over Cart Drawer */}
      <CartDrawer />
    </>
  );
}
