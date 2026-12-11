import type { CreateOrderInput, CustomerRecord, Order, OrderStatus } from "@/types";
import { mockCustomers, mockOrders } from "@/mocks/orders";
import { clientStorage } from "@/lib/storage";
import { siteConfig } from "@/config/site";

const DEMO_ORDERS_KEY = "demo_orders";

export interface OrderService {
  getOrders(): Promise<Order[]>;
  getOrderByNumber(orderNumber: string): Promise<Order | null>;
  createOrder(input: CreateOrderInput): Promise<Order>;
  updateOrderStatus(orderNumber: string, status: OrderStatus): Promise<Order | null>;
  getCustomers(): Promise<CustomerRecord[]>;
}

function getMergedOrders(): Order[] {
  const localOrders = clientStorage.get<Order[]>(DEMO_ORDERS_KEY, []);
  const map = new Map<string, Order>();
  for (const order of mockOrders) {
    map.set(order.orderNumber.toUpperCase(), order);
  }
  for (const order of localOrders) {
    map.set(order.orderNumber.toUpperCase(), order);
  }
  return Array.from(map.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export class MockOrderService implements OrderService {
  async getOrders(): Promise<Order[]> {
    return getMergedOrders();
  }

  async getOrderByNumber(orderNumber: string): Promise<Order | null> {
    const normalized = orderNumber.trim().toUpperCase();
    const all = getMergedOrders();
    return all.find((o) => o.orderNumber.toUpperCase() === normalized) ?? null;
  }

  async createOrder(input: CreateOrderInput): Promise<Order> {
    const subtotal = input.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = subtotal >= siteConfig.freeDeliveryThreshold ? 0 : siteConfig.deliveryFee;
    const total = subtotal + deliveryFee;
    const randomNum = Math.floor(2000 + Math.random() * 7900);
    const now = new Date().toISOString();

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: `ABS-2026-${randomNum}`,
      branchId: input.branchId,
      status: "pending",
      paymentMethod: "cod",
      items: input.items,
      subtotal,
      deliveryFee,
      total,
      customer: input.customer,
      createdAt: now,
      updatedAt: now,
      estimatedDeliveryAr: "خلال ٦٠ – ٩٠ دقيقة بعد تأكيد الفرع",
      estimatedDeliveryEn: "Within 60 – 90 mins after branch confirmation",
      isDemoOrder: true,
    };

    const existing = clientStorage.get<Order[]>(DEMO_ORDERS_KEY, []);
    clientStorage.set(DEMO_ORDERS_KEY, [newOrder, ...existing]);
    return newOrder;
  }

  async updateOrderStatus(orderNumber: string, status: OrderStatus): Promise<Order | null> {
    const all = getMergedOrders();
    const target = all.find(
      (o) => o.orderNumber.toUpperCase() === orderNumber.trim().toUpperCase()
    );
    if (!target) return null;

    const updated: Order = {
      ...target,
      status,
      updatedAt: new Date().toISOString(),
    };

    const existing = clientStorage.get<Order[]>(DEMO_ORDERS_KEY, []);
    const filtered = existing.filter(
      (o) => o.orderNumber.toUpperCase() !== updated.orderNumber.toUpperCase()
    );
    clientStorage.set(DEMO_ORDERS_KEY, [updated, ...filtered]);
    return updated;
  }

  async getCustomers(): Promise<CustomerRecord[]> {
    return mockCustomers;
  }
}

export const orderService: OrderService = new MockOrderService();
