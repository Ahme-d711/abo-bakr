import { Store } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/types";
import { catalogService } from "@/services";
import {
  BranchCard,
  Breadcrumbs,
  HomeGridBackground,
  PageHeroBadge,
  SectionHeader,
  StaggerGrid,
  StaggerItem,
} from "@/components/shared";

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
    <div className="relative bg-canvas">
      <HomeGridBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: tNav("home"), href: "/" },
            { label: tNav("branches") },
          ]}
        />
        <PageHeroBadge
          icon={<Store className="h-3.5 w-3.5 text-brand-accent" />}
          label="تجربتان متكاملتان"
          className="mb-4"
        />
        <SectionHeader
          title={t("branchesTitle")}
          subtitle={t("branchesSubtitle")}
          locale={locale}
          className="mb-8"
        />
        <StaggerGrid staggerDelay={0.12} className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {branches.map((branch) => (
            <StaggerItem key={branch.id} className="h-full">
              <BranchCard branch={branch} variant="showcase" />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </div>
  );
}
