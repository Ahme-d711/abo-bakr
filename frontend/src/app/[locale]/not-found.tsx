import { Compass } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { UiEmptyState, uiButtonVariants } from "@/components/ui";
import { cn } from "@/lib/utils/cn";

export default function LocaleNotFound() {
  const t = useTranslations("common");

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl items-center justify-center px-4 py-16">
      <UiEmptyState
        icon={<Compass className="h-7 w-7" />}
        title={t("notFoundTitle")}
        description={t("notFoundDesc")}
        action={
          <Link
            href="/"
            className={cn(uiButtonVariants({ variant: "primary", size: "lg" }))}
          >
            {t("goHome")}
          </Link>
        }
      />
    </div>
  );
}
