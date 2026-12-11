"use client";

import * as React from "react";
import {
  Banknote,
  Layers,
  Package,
  ShoppingCart,
  Store,
  Users,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale, Order, Product } from "@/types";
import { catalogService, orderService } from "@/services";
import { formatDate, formatPrice } from "@/lib/format";
import { Link } from "@/i18n/navigation";
import {
  UiBadge,
  UiCard,
  UiCardContent,
  UiCardHeader,
  UiCardTitle,
  UiTable,
  UiTableBody,
  UiTableCell,
  UiTableHead,
  UiTableHeader,
  UiTableRow,
  uiButtonVariants,
} from "@/components/ui";
import { OrderStatusBadge } from "@/components/shared";
import { cn } from "@/lib/utils/cn";

export default function AdminOverviewPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("admin");
  const tBranch = useTranslations("branches");

  const [orders, setOrders] = React.useState<Order[]>([]);
  const [products, setProducts] = React.useState<Product[]>([]);
  const [customersCount, setCustomersCount] = React.useState(0);

  React.useEffect(() => {
    Promise.all([
      orderService.getOrders(),
      catalogService.getProducts(),
      orderService.getCustomers(),
    ]).then(([o, p, c]) => {
      setOrders(o);
      setProducts(p);
      setCustomersCount(c.length);
    });
  }, []);

  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  const kpis = [
    {
      label: t("kpi.totalOrders"),
      value: String(orders.length),
      icon: ShoppingCart,
      tone: "bg-brand-primary-soft text-brand-primary",
    },
    {
      label: t("kpi.revenue"),
      value: formatPrice(totalRevenue, locale),
      icon: Banknote,
      tone: "bg-brand-accent-soft text-brand-accent",
    },
    {
      label: t("kpi.activeProducts"),
      value: String(products.length),
      icon: Package,
      tone: "bg-status-info-soft text-status-info",
    },
    {
      label: t("kpi.customers"),
      value: String(customersCount),
      icon: Users,
      tone: "bg-status-success-soft text-status-success",
    },
  ];

  const souqCount = orders.filter((o) => o.branchId === "al-souq").length;
  const ataraCount = orders.filter((o) => o.branchId === "al-atara").length;

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(({ label, value, icon: Icon, tone }) => (
          <UiCard key={label}>
            <UiCardContent className="p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-fg-muted">{label}</p>
                <p className="mt-1.5 text-2xl font-extrabold text-fg-primary">{value}</p>
              </div>
              <div className={cn("flex h-11 w-11 items-center justify-center rounded-xl", tone)}>
                <Icon className="h-5 w-5" />
              </div>
            </UiCardContent>
          </UiCard>
        ))}
      </div>

      {/* Dexef ERP Status + Branch Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <UiCard className="lg:col-span-7 border-brand-primary/25">
          <UiCardHeader className="flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary text-brand-primary-fg">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <UiCardTitle>{t("dexefStatus")}</UiCardTitle>
                <p className="text-xs text-fg-muted mt-0.5">https://dexef.com/</p>
              </div>
            </div>
            <UiBadge variant="warning">{t("dexefPending")}</UiBadge>
          </UiCardHeader>
          <UiCardContent>
            <p className="text-sm text-fg-secondary leading-relaxed">{t("dexefDesc")}</p>
          </UiCardContent>
        </UiCard>

        <UiCard className="lg:col-span-5">
          <UiCardHeader>
            <UiCardTitle className="flex items-center gap-2">
              <Store className="h-4 w-4 text-brand-primary" />
              <span>{locale === "ar" ? "توزيع الطلبات حسب الفرع" : "Orders by Branch"}</span>
            </UiCardTitle>
          </UiCardHeader>
          <UiCardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-branch-souq-soft/60 p-3.5">
              <span className="text-sm font-bold text-branch-souq">
                {tBranch("al-souq.name")}
              </span>
              <span className="text-lg font-extrabold text-fg-primary">{souqCount}</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-branch-atara-soft/60 p-3.5">
              <span className="text-sm font-bold text-branch-atara">
                {tBranch("al-atara.name")}
              </span>
              <span className="text-lg font-extrabold text-fg-primary">{ataraCount}</span>
            </div>
          </UiCardContent>
        </UiCard>
      </div>

      {/* Recent Orders */}
      <UiCard>
        <UiCardHeader className="flex-row items-center justify-between">
          <UiCardTitle>{t("recentOrders")}</UiCardTitle>
          <Link
            href="/admin/orders"
            className={cn(uiButtonVariants({ variant: "outline", size: "sm" }))}
          >
            {locale === "ar" ? "عرض كل الطلبات" : "View All Orders"}
          </Link>
        </UiCardHeader>
        <UiCardContent>
          <UiTable>
            <UiTableHeader>
              <UiTableRow>
                <UiTableHead>#</UiTableHead>
                <UiTableHead>{locale === "ar" ? "العميل" : "Customer"}</UiTableHead>
                <UiTableHead>{locale === "ar" ? "الفرع" : "Branch"}</UiTableHead>
                <UiTableHead>{locale === "ar" ? "الحالة" : "Status"}</UiTableHead>
                <UiTableHead>{locale === "ar" ? "الإجمالي" : "Total"}</UiTableHead>
                <UiTableHead>{locale === "ar" ? "التاريخ" : "Date"}</UiTableHead>
              </UiTableRow>
            </UiTableHeader>
            <UiTableBody>
              {orders.slice(0, 6).map((order) => (
                <UiTableRow key={order.id}>
                  <UiTableCell className="font-mono font-bold text-brand-primary">
                    {order.orderNumber}
                  </UiTableCell>
                  <UiTableCell>{order.customer.fullName}</UiTableCell>
                  <UiTableCell>
                    <UiBadge variant={order.branchId === "al-souq" ? "souq" : "atara"}>
                      {tBranch(`${order.branchId}.short`)}
                    </UiBadge>
                  </UiTableCell>
                  <UiTableCell>
                    <OrderStatusBadge status={order.status} />
                  </UiTableCell>
                  <UiTableCell className="font-bold">
                    {formatPrice(order.total, locale)}
                  </UiTableCell>
                  <UiTableCell className="text-fg-muted text-xs">
                    {formatDate(order.createdAt, locale)}
                  </UiTableCell>
                </UiTableRow>
              ))}
            </UiTableBody>
          </UiTable>
        </UiCardContent>
      </UiCard>
    </div>
  );
}
