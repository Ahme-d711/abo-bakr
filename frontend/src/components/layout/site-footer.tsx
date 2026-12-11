import Image from "next/image";
import { Banknote, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { mainNavItems } from "@/config/navigation";
import type { Locale } from "@/types";
import { UiBadge } from "@/components/ui";

export function SiteFooter() {
  const locale = useLocale() as Locale;
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tBrand = useTranslations("brand");
  const tBranch = useTranslations("branches");

  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4">
            <Link href="/" aria-label={tBrand("name")} className="inline-flex items-center">
              <Image
                src={siteConfig.logoLightPath}
                alt={tBrand("name")}
                width={250}
                height={44}
                unoptimized
                className="block dark:hidden h-10 sm:h-11 w-auto object-contain"
              />
              <Image
                src={siteConfig.logoDarkPath}
                alt={tBrand("name")}
                width={250}
                height={44}
                unoptimized
                className="hidden dark:block h-10 sm:h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-fg-secondary leading-relaxed">{t("description")}</p>
            <UiBadge variant="primary" className="gap-1.5 py-1 px-3">
              <Banknote className="h-3.5 w-3.5" />
              <span>{t("codBadge")}</span>
            </UiBadge>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold text-fg-primary mb-4">{t("quickLinks")}</h3>
            <ul className="space-y-2.5 text-sm text-fg-secondary">
              {mainNavItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="hover:text-brand-primary transition-colors"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/admin"
                  className="hover:text-brand-primary transition-colors font-medium"
                >
                  {tNav("admin")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h3 className="text-sm font-bold text-fg-primary mb-4">{t("branchesTitle")}</h3>
            <div className="space-y-4 text-sm text-fg-secondary">
              <div>
                <Link
                  href="/shop?branch=al-souq"
                  className="font-bold text-branch-souq hover:underline"
                >
                  {tBranch("al-souq.name")}
                </Link>
                <p className="mt-0.5 text-xs text-fg-muted">{tBranch("al-souq.tagline")}</p>
              </div>
              <div>
                <Link
                  href="/shop?branch=al-atara"
                  className="font-bold text-branch-atara hover:underline"
                >
                  {tBranch("al-atara.name")}
                </Link>
                <p className="mt-0.5 text-xs text-fg-muted">{tBranch("al-atara.tagline")}</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-fg-primary mb-4">{t("contactTitle")}</h3>
            <ul className="space-y-3 text-sm text-fg-secondary">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-brand-primary shrink-0" />
                <span dir="ltr">{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brand-primary shrink-0" />
                <span dir="ltr">{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                <span>
                  {locale === "ar" ? siteConfig.contact.hoursAr : siteConfig.contact.hoursEn}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                <span>{locale === "ar" ? "القاهرة والجيزة — مصر" : "Cairo & Giza, Egypt"}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t("copyright", { year: new Date().getFullYear() })}</p>
          <p>{t("demoFooterNote")}</p>
        </div>
      </div>
    </footer>
  );
}
