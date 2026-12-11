import Image from "next/image";
import { Award, Layers, ShieldCheck, Store } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/types";
import { Breadcrumbs, SectionHeader } from "@/components/shared";
import { UiCard, UiCardContent } from "@/components/ui";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const t = await getTranslations("about");
  const tNav = await getTranslations("nav");
  const tHome = await getTranslations("home");

  const values = [
    { icon: Award, title: t("value1Title"), desc: t("value1Desc") },
    { icon: Store, title: t("value2Title"), desc: t("value2Desc") },
    { icon: ShieldCheck, title: t("value3Title"), desc: t("value3Desc") },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      <Breadcrumbs
        locale={locale}
        items={[
          { label: tNav("home"), href: "/" },
          { label: tNav("about") },
        ]}
      />

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-accent">
            {t("eyebrow")}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-fg-primary leading-tight">
            {t("title")}
          </h1>
          <p className="text-base text-fg-secondary leading-relaxed">{t("subtitle")}</p>
          <p className="text-sm text-fg-secondary leading-relaxed">{tHome("storyBody")}</p>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border lg:col-span-6">
          <Image
            src="/images/about/brand-story-market.jpg"
            alt={t("title")}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>

      <section className="space-y-6">
        <SectionHeader title={t("valuesTitle")} locale={locale} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {values.map(({ icon: Icon, title, desc }) => (
            <UiCard key={title}>
              <UiCardContent className="p-6 space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary-soft text-brand-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-base font-bold text-fg-primary">{title}</h2>
                <p className="text-sm text-fg-secondary leading-relaxed">{desc}</p>
              </UiCardContent>
            </UiCard>
          ))}
        </div>
      </section>

      <div className="rounded-3xl border border-brand-primary/20 bg-brand-primary-soft/40 p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-primary text-brand-primary-fg">
          <Layers className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-fg-primary">{t("erpNoteTitle")}</h2>
          <p className="mt-1.5 text-sm text-fg-secondary leading-relaxed max-w-3xl">
            {t("erpNoteDesc")}
          </p>
        </div>
      </div>
    </div>
  );
}
