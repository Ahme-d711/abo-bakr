"use client";

import * as React from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  FolderTree,
  LayoutDashboard,
  Megaphone,
  Menu,
  Package,
  Settings,
  ShoppingCart,
  Store,
  Users,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { adminNavItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/types";
import { UiBadge, UiSheet } from "@/components/ui";
import { ThemeSwitcher } from "@/components/shared";
import { cn } from "@/lib/utils/cn";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  overview: LayoutDashboard,
  orders: ShoppingCart,
  products: Package,
  categories: FolderTree,
  branches: Store,
  promotions: Megaphone,
  customers: Users,
  settings: Settings,
};

export function AdminShell({ children }: { children: React.ReactNode }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const t = useTranslations("admin");
  const tBrand = useTranslations("brand");
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const BackIcon = locale === "ar" ? ArrowRight : ArrowLeft;

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex flex-col gap-2 px-4 py-5 border-b border-border">
        <Image
          src={siteConfig.logoLightPath}
          alt={tBrand("name")}
          width={185}
          height={32}
          unoptimized
          className="block dark:hidden h-8 w-auto object-contain self-start"
        />
        <Image
          src={siteConfig.logoDarkPath}
          alt={tBrand("name")}
          width={185}
          height={32}
          unoptimized
          className="hidden dark:block h-8 w-auto object-contain self-start"
        />
        <UiBadge variant="accent" className="w-fit text-[10px]">
          {t("demoBadge")}
        </UiBadge>
      </div>

      <nav className="flex-1 space-y-1 p-3 overflow-y-auto" aria-label="Admin navigation">
        {adminNavItems.map((item) => {
          const Icon = iconMap[item.key] ?? LayoutDashboard;
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                isActive
                  ? "bg-brand-primary text-brand-primary-fg shadow-xs"
                  : "text-fg-secondary hover:bg-surface-subtle hover:text-fg-primary"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{t(`nav.${item.key}`)}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface-subtle px-3 py-2.5 text-xs font-bold text-fg-primary hover:bg-surface-muted transition-colors"
        >
          <BackIcon className="h-3.5 w-3.5" />
          <span>{t("backToStore")}</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-canvas text-fg-primary">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col border-e border-border bg-surface sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Main Content Column */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-surface/95 px-4 sm:px-6 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-fg-primary hover:bg-surface-subtle cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-base sm:text-lg font-extrabold text-fg-primary truncate">
              {t("title")}
            </h1>
          </div>

          <ThemeSwitcher />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          <div className="rounded-xl border border-brand-accent/25 bg-brand-accent-soft/40 px-4 py-2.5 text-xs text-fg-secondary">
            {t("demoSubtitle")}
          </div>
          {children}
        </main>
      </div>

      {/* Mobile Sidebar Sheet */}
      <UiSheet
        open={sidebarOpen}
        onOpenChange={setSidebarOpen}
        title={t("title")}
        side="start"
        className="p-0"
      >
        {SidebarContent}
      </UiSheet>
    </div>
  );
}
