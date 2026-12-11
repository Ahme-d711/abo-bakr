import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { AppProviders } from "@/components/providers/app-providers";
import type { Locale } from "@/types";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = hasLocale(routing.locales, locale) ? locale : "ar";
  const t = await getTranslations({ locale: resolvedLocale, namespace: "brand" });

  return {
    metadataBase: new URL("https://abo-bakr-souq.myeasyorders.com"),
    title: {
      default: `${t("name")} | ${t("englishName")}`,
      template: `%s | ${t("name")}`,
    },
    description: t("tagline"),
    icons: {
      icon: "/brand-icon.png",
      apple: "/brand-icon.png",
    },
    openGraph: {
      title: `${t("name")} — ${t("englishName")}`,
      description: t("tagline"),
      type: "website",
      locale: resolvedLocale === "ar" ? "ar_EG" : "en_US",
      images: [{ url: "/images/hero/hero-main.jpg" }],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <div dir={dir} lang={locale} className="min-h-screen">
      <NextIntlClientProvider locale={locale} messages={messages}>
        <AppProviders locale={locale as Locale}>{children}</AppProviders>
      </NextIntlClientProvider>
    </div>
  );
}
