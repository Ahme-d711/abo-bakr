"use client";

import * as React from "react";
import { Monitor, Moon, Sun } from "lucide-react";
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
  const { theme, setTheme, resolvedTheme } = useTheme();
  const t = useTranslations("nav");
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (variant === "segmented") {
    const modes = [
      { id: "light", label: t("light"), icon: Sun },
      { id: "dark", label: t("dark"), icon: Moon },
      { id: "system", label: t("system"), icon: Monitor },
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
          const active = mounted && theme === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTheme(id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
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

  const cycleTheme = () => {
    if (!mounted) return;
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("system");
    else setTheme("light");
  };

  const currentLabel = !mounted
    ? t("theme")
    : theme === "system"
    ? `${t("theme")}: ${t("system")}`
    : theme === "dark"
    ? `${t("theme")}: ${t("dark")}`
    : `${t("theme")}: ${t("light")}`;

  return (
    <button
      type="button"
      onClick={cycleTheme}
      title={currentLabel}
      aria-label={currentLabel}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-fg-secondary hover:bg-surface-subtle hover:text-fg-primary transition-colors cursor-pointer",
        className
      )}
    >
      {!mounted ? (
        <Sun className="h-4 w-4" />
      ) : theme === "system" ? (
        <Monitor className="h-4 w-4" />
      ) : resolvedTheme === "dark" ? (
        <Moon className="h-4 w-4" />
      ) : (
        <Sun className="h-4 w-4" />
      )}
    </button>
  );
}
