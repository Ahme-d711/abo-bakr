"use client";

import * as React from "react";
import { Eye } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import type { Locale, Order, OrderStatus } from "@/types";
import { orderService } from "@/services";
import { formatDateTime, formatPrice } from "@/lib/format";
import {
  UiBadge,
  UiButton,
  UiEmptyState,
  UiInput,
  UiSelect,
  UiSeparator,
  UiSheet,
  UiTable,
  UiTableBody,
  UiTableCell,
  UiTableHead,
  UiTableHeader,
  UiTableRow,
} from "@/components/ui";
import { OrderStatusBadge } from "@/components/shared";

const ALL_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "preparing",
  "out_for_delivery",
  "delivered",
  "cancelled",
];

export default function AdminOrdersPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("admin");
  const tTrack = useTranslations("trackOrder.status");
  const tBranch = useTranslations("branches");

  const [orders, setOrders] = React.useState<Order[]>([]);
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<string>("all");
  const [selectedOrder, setSelectedOrder] = React.useState<Order | null>(null);

  React.useEffect(() => {
    orderService.getOrders().then(setOrders);
  }, []);

  const filtered = React.useMemo(() => {
    return orders.filter((o) => {
      if (statusFilter !== "all" && o.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          o.orderNumber.toLowerCase().includes(q) ||
          o.customer.fullName.toLowerCase().includes(q) ||
          o.customer.phone.includes(q)
        );
      }
      return true;
    });
  }, [orders, search, statusFilter]);

  const handleStatusChange = async (orderNumber: string, status: OrderStatus) => {
    const updated = await orderService.updateOrderStatus(orderNumber, status);
    if (updated) {
      setOrders((prev) =>
        prev.map((o) => (o.orderNumber === orderNumber ? updated : o))
      );
      if (selectedOrder?.orderNumber === orderNumber) {
        setSelectedOrder(updated);
      }
      toast.success(t("statusUpdated"));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-extrabold text-fg-primary">{t("nav.orders")}</h2>
        <div className="flex flex-col sm:flex-row gap-2.5 sm:w-auto w-full">
          <UiInput
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("searchOrders")}
            className="sm:w-64"
          />
          <UiSelect
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="sm:w-44"
          >
            <option value="all">{t("allStatuses")}</option>
            {ALL_STATUSES.map((s) => (
              <option key={s} value={s}>
                {tTrack(s)}
              </option>
            ))}
          </UiSelect>
        </div>
      </div>

      {filtered.length === 0 ? (
        <UiEmptyState
          title={locale === "ar" ? "لا توجد طلبات مطابقة" : "No matching orders"}
          description={
            locale === "ar"
              ? "جرّب تعديل البحث أو تصفية الحالة."
              : "Try adjusting your search or status filter."
          }
        />
      ) : (
        <UiTable>
          <UiTableHeader>
            <UiTableRow>
              <UiTableHead>#</UiTableHead>
              <UiTableHead>{locale === "ar" ? "العميل" : "Customer"}</UiTableHead>
              <UiTableHead>{locale === "ar" ? "الفرع" : "Branch"}</UiTableHead>
              <UiTableHead>{locale === "ar" ? "الإجمالي (COD)" : "Total (COD)"}</UiTableHead>
              <UiTableHead>{locale === "ar" ? "الحالة" : "Status"}</UiTableHead>
              <UiTableHead>{t("actions")}</UiTableHead>
            </UiTableRow>
          </UiTableHeader>
          <UiTableBody>
            {filtered.map((order) => (
              <UiTableRow key={order.id}>
                <UiTableCell className="font-mono font-bold text-brand-primary">
                  {order.orderNumber}
                </UiTableCell>
                <UiTableCell>
                  <p className="font-semibold text-fg-primary">{order.customer.fullName}</p>
                  <p className="text-xs text-fg-muted" dir="ltr">
                    {order.customer.phone}
                  </p>
                </UiTableCell>
                <UiTableCell>
                  <UiBadge variant={order.branchId === "al-souq" ? "souq" : "atara"}>
                    {tBranch(`${order.branchId}.short`)}
                  </UiBadge>
                </UiTableCell>
                <UiTableCell className="font-bold">
                  {formatPrice(order.total, locale)}
                </UiTableCell>
                <UiTableCell>
                  <UiSelect
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.orderNumber, e.target.value as OrderStatus)
                    }
                    className="h-8 w-40 text-xs"
                  >
                    {ALL_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {tTrack(s)}
                      </option>
                    ))}
                  </UiSelect>
                </UiTableCell>
                <UiTableCell>
                  <UiButton
                    variant="outline"
                    size="xs"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{t("viewDetails")}</span>
                  </UiButton>
                </UiTableCell>
              </UiTableRow>
            ))}
          </UiTableBody>
        </UiTable>
      )}

      {/* Order Details Sheet */}
      <UiSheet
        open={Boolean(selectedOrder)}
        onOpenChange={(open) => !open && setSelectedOrder(null)}
        title={selectedOrder?.orderNumber}
        description={
          selectedOrder ? formatDateTime(selectedOrder.createdAt, locale) : undefined
        }
      >
        {selectedOrder && (
          <div className="space-y-5 text-sm">
            <div className="flex items-center justify-between">
              <OrderStatusBadge status={selectedOrder.status} />
              <UiBadge variant="solidPrimary">COD</UiBadge>
            </div>

            <div className="rounded-xl bg-surface-subtle p-4 space-y-1.5">
              <p className="font-bold text-fg-primary">{selectedOrder.customer.fullName}</p>
              <p className="text-fg-secondary" dir="ltr">
                {selectedOrder.customer.phone}
              </p>
              <p className="text-fg-secondary">
                {selectedOrder.customer.city} — {selectedOrder.customer.area}
              </p>
              <p className="text-xs text-fg-muted">{selectedOrder.customer.address}</p>
            </div>

            <UiSeparator />

            <ul className="space-y-2.5">
              {selectedOrder.items.map((item) => (
                <li key={item.productId} className="flex justify-between gap-2">
                  <span className="text-fg-secondary">
                    {locale === "ar" ? item.nameAr : item.nameEn} × {item.quantity}
                  </span>
                  <span className="font-bold text-fg-primary shrink-0">
                    {formatPrice(item.price * item.quantity, locale)}
                  </span>
                </li>
              ))}
            </ul>

            <UiSeparator />

            <div className="flex justify-between text-base font-extrabold text-brand-primary">
              <span>{locale === "ar" ? "الإجمالي" : "Total"}</span>
              <span>{formatPrice(selectedOrder.total, locale)}</span>
            </div>
          </div>
        )}
      </UiSheet>
    </div>
  );
}
