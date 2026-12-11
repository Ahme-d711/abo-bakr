# Abo Bakr Souq (سوق أبو بكر)

Monorepo for **Abo Bakr Souq (سوق أبو بكر)** — an Egyptian grocery & authentic spices e-commerce platform serving two specialized branches: **Al Souq (فرع السوق)** and **Al Atara (فرع العطارة)**.

## Repository Structure

```text
abobakr/
├── frontend/   # Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Motion + Base UI
└── backend/    # (Upcoming) NestJS + TypeScript + PostgreSQL + Prisma + Dexef ERP integration
```

## Frontend Highlights

- **Arabic-first (RTL)** dark botanical forest-green brand identity extracted from the official Abo Bakr Souq logo.
- **Dual-Branch Catalog**: Browse Al Souq (everyday pantry staples) and Al Atara (freshly ground spices, herbs, nuts & dates).
- **Complete Storefront**: Editorial Home, Shop with live filtering & sorting, Categories, Product Details, Favorites page, Cart & slide-over Cart Drawer, Cash on Delivery (COD) Checkout, Order Confirmation, Order Tracking, Branches, About, and Contact.
- **Admin Dashboard Demo (`/ar/admin`)**: Overview KPIs, Orders management, Products catalog, Categories, Branches, Promotions, Customers, and Dexef ERP status placeholder.
- **Service-Layer Architecture**: Centralized mock data behind typed `CatalogService` and `OrderService` interfaces, ready to swap in the upcoming NestJS API.

## Getting Started (Frontend)

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects automatically to `/ar`).

## Commercial & ERP Note

Dexef ERP remains the commercial source of truth for products, pricing, and inventory. All current frontend prices and stock levels are demonstration data until server-side NestJS + Dexef ERP integration is completed in the next phase.
