import { useTranslations } from "next-intl";
import type { OrderStatus } from "@/types";
import { UiBadge, type UiBadgeProps } from "@/components/ui";

const statusVariantMap: Record<OrderStatus, UiBadgeProps["variant"]> = {
  pending: "warning",
  confirmed: "info",
  preparing: "accent",
  out_for_delivery: "primary",
  delivered: "success",
  cancelled: "danger",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const t = useTranslations("trackOrder.status");
  return <UiBadge variant={statusVariantMap[status]}>{t(status)}</UiBadge>;
}
