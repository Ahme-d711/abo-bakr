import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/types";
import { catalogService } from "@/services";
import { BranchCard, Breadcrumbs, SectionHeader } from "@/components/shared";

export default async function BranchesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const t = await getTranslations("home");
  const tNav = await getTranslations("nav");
  const branches = await catalogService.getBranches();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs
        locale={locale}
        items={[
          { label: tNav("home"), href: "/" },
          { label: tNav("branches") },
        ]}
      />
      <SectionHeader
        eyebrow={t("branchesEyebrow")}
        title={t("branchesTitle")}
        subtitle={t("branchesSubtitle")}
        locale={locale}
        className="mb-8"
      />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {branches.map((branch) => (
          <BranchCard key={branch.id} branch={branch} variant="showcase" />
        ))}
      </div>
    </div>
  );
}
