"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import type { CustomerRecord, Locale } from "@/types";
import { orderService } from "@/services";
import { formatDate, formatPrice } from "@/lib/format";
import {
  UiBadge,
  UiInput,
  UiTable,
  UiTableBody,
  UiTableCell,
  UiTableHead,
  UiTableHeader,
  UiTableRow,
} from "@/components/ui";

export default function AdminCustomersPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("admin");
  const tBranch = useTranslations("branches");
  const [customers, setCustomers] = React.useState<CustomerRecord[]>([]);
  const [search, setSearch] = React.useState("");

  React.useEffect(() => {
    orderService.getCustomers().then(setCustomers);
  }, []);

  const filtered = customers.filter((c) => {
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    return c.fullName.toLowerCase().includes(q) || c.phone.includes(q) || c.area.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-extrabold text-fg-primary">{t("nav.customers")}</h2>
        <UiInput
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={locale === "ar" ? "ابحث بالاسم أو الهاتف..." : "Search name or phone..."}
          className="sm:w-64"
        />
      </div>

      <UiTable>
        <UiTableHeader>
          <UiTableRow>
            <UiTableHead>{locale === "ar" ? "العميل" : "Customer"}</UiTableHead>
            <UiTableHead>{locale === "ar" ? "الهاتف" : "Phone"}</UiTableHead>
            <UiTableHead>{locale === "ar" ? "المنطقة" : "Location"}</UiTableHead>
            <UiTableHead>{locale === "ar" ? "الفرع المفضل" : "Preferred Branch"}</UiTableHead>
            <UiTableHead>{locale === "ar" ? "الطلبات" : "Orders"}</UiTableHead>
            <UiTableHead>{locale === "ar" ? "إجمالي الإنفاق" : "Total Spent"}</UiTableHead>
            <UiTableHead>{locale === "ar" ? "آخر طلب" : "Last Order"}</UiTableHead>
          </UiTableRow>
        </UiTableHeader>
        <UiTableBody>
          {filtered.map((cust) => (
            <UiTableRow key={cust.id}>
              <UiTableCell className="font-bold text-fg-primary">{cust.fullName}</UiTableCell>
              <UiTableCell dir="ltr" className="text-fg-secondary">
                {cust.phone}
              </UiTableCell>
              <UiTableCell>
                {cust.city} — {cust.area}
              </UiTableCell>
              <UiTableCell>
                <UiBadge variant={cust.preferredBranch === "al-souq" ? "souq" : "atara"}>
                  {tBranch(`${cust.preferredBranch}.short`)}
                </UiBadge>
              </UiTableCell>
              <UiTableCell className="font-semibold">{cust.ordersCount}</UiTableCell>
              <UiTableCell className="font-bold text-brand-primary">
                {formatPrice(cust.totalSpent, locale)}
              </UiTableCell>
              <UiTableCell className="text-xs text-fg-muted">
                {formatDate(cust.lastOrderAt, locale)}
              </UiTableCell>
            </UiTableRow>
          ))}
        </UiTableBody>
      </UiTable>
    </div>
  );
}
