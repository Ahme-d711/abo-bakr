import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/types";
import { Breadcrumbs, HomeGridBackground } from "@/components/shared";
import { AboutExperience } from "@/features/about/about-experience";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const tNav = await getTranslations("nav");

  return (
    <div className="relative bg-canvas">
      <HomeGridBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: tNav("home"), href: "/" },
            { label: tNav("about") },
          ]}
        />
        <AboutExperience />
      </div>
    </div>
  );
}
