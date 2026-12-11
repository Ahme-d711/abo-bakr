import type { BranchCode } from "./branch";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type PaymentMethod = "cod";

export interface OrderItem {
  productId: string;
  sku: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  unitAr: string;
  unitEn: string;
  image: string;
  price: number;
  quantity: number;
}

export interface OrderCustomerInfo {
  fullName: string;
  phone: string;
  secondaryPhone?: string;
  city: string;
  area: string;
  address: string;
  deliveryInstructions?: string;
  notes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  branchId: BranchCode;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  customer: OrderCustomerInfo;
  createdAt: string;
  updatedAt: string;
  estimatedDeliveryAr: string;
  estimatedDeliveryEn: string;
  isDemoOrder: boolean;
}

export interface CreateOrderInput {
  branchId: BranchCode;
  items: OrderItem[];
  customer: OrderCustomerInfo;
}
