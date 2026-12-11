"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";

const emptySubscribe = () => () => {};

export function ThemeSwitcher({
  variant = "compact",
  className,
}: {
  variant?: "compact" | "segmented";
  className?: string;
}) {
  const { setTheme, resolvedTheme } = useTheme();
  const t = useTranslations("nav");
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = mounted && resolvedTheme === "dark";

  if (variant === "segmented") {
    const modes = [
      { id: "light", label: t("light"), icon: Sun },
      { id: "dark", label: t("dark"), icon: Moon },
    ] as const;

    return (
      <div
        className={cn(
          "inline-flex items-center rounded-xl border border-border bg-surface-subtle p-1 gap-1",
          className
        )}
        role="group"
        aria-label={t("theme")}
      >
        {modes.map(({ id, label, icon: Icon }) => {
          const active = mounted && resolvedTheme === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTheme(id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                active
                  ? "bg-surface text-brand-primary shadow-xs"
                  : "text-fg-secondary hover:text-fg-primary"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const toggleTheme = () => {
    if (!mounted) return;
    setTheme(isDark ? "light" : "dark");
  };

  const currentLabel = !mounted
    ? t("theme")
    : isDark
    ? `${t("theme")}: ${t("light")}`
    : `${t("theme")}: ${t("dark")}`;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={currentLabel}
      aria-label={currentLabel}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-default bg-surface/80 text-fg-secondary backdrop-blur-md transition-all duration-200 hover:border-brand-primary/60 hover:bg-brand-primary-soft/50 hover:text-brand-primary cursor-pointer",
        className
      )}
    >
      {!mounted ? (
        <Moon className="h-[18px] w-[18px]" />
      ) : isDark ? (
        <Sun className="h-[18px] w-[18px]" />
      ) : (
        <Moon className="h-[18px] w-[18px]" />
      )}
    </button>
  );
}
