export interface NavItem {
  key: string;
  href: string;
}

export const mainNavItems: NavItem[] = [
  { key: "home", href: "/" },
  { key: "shop", href: "/shop" },
  { key: "categories", href: "/categories" },
  { key: "branches", href: "/branches" },
  { key: "trackOrder", href: "/track-order" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
];

export const adminNavItems: NavItem[] = [
  { key: "overview", href: "/admin" },
  { key: "orders", href: "/admin/orders" },
  { key: "products", href: "/admin/products" },
  { key: "categories", href: "/admin/categories" },
  { key: "branches", href: "/admin/branches" },
  { key: "promotions", href: "/admin/promotions" },
  { key: "customers", href: "/admin/customers" },
  { key: "settings", href: "/admin/settings" },
];
