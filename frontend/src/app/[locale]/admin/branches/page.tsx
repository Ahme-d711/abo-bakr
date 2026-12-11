"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import type { Branch } from "@/types";
import { catalogService } from "@/services";
import { BranchCard } from "@/components/shared";

export default function AdminBranchesPage() {
  const t = useTranslations("admin");
  const [branches, setBranches] = React.useState<Branch[]>([]);

  React.useEffect(() => {
    catalogService.getBranches().then(setBranches);
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-extrabold text-fg-primary">{t("nav.branches")}</h2>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {branches.map((branch) => (
          <BranchCard key={branch.id} branch={branch} variant="compact" />
        ))}
      </div>
    </div>
  );
}
