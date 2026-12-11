"use client";

import * as React from "react";
import Image from "next/image";
import { Pencil, Plus } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import type { Category, Locale, Product } from "@/types";
import { catalogService } from "@/services";
import { formatPrice } from "@/lib/format";
import {
  UiBadge,
  UiButton,
  UiDialog,
  UiEmptyState,
  UiFormField,
  UiInput,
  UiSelect,
  UiTable,
  UiTableBody,
  UiTableCell,
  UiTableHead,
  UiTableHeader,
  UiTableRow,
} from "@/components/ui";

export default function AdminProductsPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("admin");
  const tBranch = useTranslations("branches");

  const [products, setProducts] = React.useState<Product[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [search, setSearch] = React.useState("");
  const [branchFilter, setBranchFilter] = React.useState("all");

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Product | null>(null);
  const [nameAr, setNameAr] = React.useState("");
  const [nameEn, setNameEn] = React.useState("");
  const [price, setPrice] = React.useState("95");
  const [sku, setSku] = React.useState("");
  const [categoryId, setCategoryId] = React.useState("cat-rice-grains");

  React.useEffect(() => {
    Promise.all([catalogService.getProducts(), catalogService.getCategories()]).then(
      ([p, c]) => {
        setProducts(p);
        setCategories(c);
      }
    );
  }, []);

  const openCreate = () => {
    setEditing(null);
    setNameAr("");
    setNameEn("");
    setPrice("95");
    setSku(`ABS-DEMO-${Math.floor(100 + Math.random() * 899)}`);
    setCategoryId(categories[0]?.id ?? "cat-rice-grains");
    setDialogOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setNameAr(p.nameAr);
    setNameEn(p.nameEn);
    setPrice(String(p.price));
    setSku(p.sku);
    setCategoryId(p.categoryId);
    setDialogOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameAr.trim() || !nameEn.trim()) return;
    const numericPrice = Math.max(1, Number(price) || 0);

    if (editing) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editing.id
            ? { ...item, nameAr, nameEn, price: numericPrice, sku, categoryId }
            : item
        )
      );
    } else {
      const created: Product = {
        id: `prod-demo-${Date.now()}`,
        sku,
        slug: `demo-${Date.now()}`,
        nameAr,
        nameEn,
        shortDescAr: nameAr,
        shortDescEn: nameEn,
        descriptionAr: nameAr,
        descriptionEn: nameEn,
        price: numericPrice,
        unitAr: "٥٠٠ جم",
        unitEn: "500 g",
        categoryId,
        branchIds: ["al-souq"],
        image: "/images/products/egyptian-white-rice.jpg",
        gallery: ["/images/products/egyptian-white-rice.jpg"],
        isFeatured: false,
        isBestSeller: false,
        isActive: true,
        stockStatus: "in_stock",
        mockStockQty: 25,
        demoRating: 4.8,
        demoReviewCount: 1,
      };
      setProducts((prev) => [created, ...prev]);
    }
    toast.success(t("productSaved"));
    setDialogOpen(false);
  };

  const filtered = products.filter((p) => {
    if (branchFilter !== "all" && !p.branchIds.includes(branchFilter as "al-souq" | "al-atara")) {
      return false;
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return (
        p.nameAr.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-extrabold text-fg-primary">{t("nav.products")}</h2>
        <div className="flex flex-wrap items-center gap-2.5">
          <UiInput
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("searchProducts")}
            className="w-full sm:w-56"
          />
          <UiSelect
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            className="w-36"
          >
            <option value="all">{locale === "ar" ? "كل الفروع" : "All Branches"}</option>
            <option value="al-souq">{tBranch("al-souq.short")}</option>
            <option value="al-atara">{tBranch("al-atara.short")}</option>
          </UiSelect>
          <UiButton onClick={openCreate} variant="primary" size="md">
            <Plus className="h-4 w-4" />
            <span>{t("addProduct")}</span>
          </UiButton>
        </div>
      </div>

      {filtered.length === 0 ? (
        <UiEmptyState
          title={locale === "ar" ? "لا توجد منتجات مطابقة" : "No products found"}
        />
      ) : (
        <UiTable>
          <UiTableHeader>
            <UiTableRow>
              <UiTableHead>{locale === "ar" ? "المنتج" : "Product"}</UiTableHead>
              <UiTableHead>SKU</UiTableHead>
              <UiTableHead>{locale === "ar" ? "الفرع" : "Branch"}</UiTableHead>
              <UiTableHead>{locale === "ar" ? "السعر" : "Price"}</UiTableHead>
              <UiTableHead>{locale === "ar" ? "التوفر (تجريبي)" : "Stock (Demo)"}</UiTableHead>
              <UiTableHead>{t("actions")}</UiTableHead>
            </UiTableRow>
          </UiTableHeader>
          <UiTableBody>
            {filtered.map((product) => (
              <UiTableRow key={product.id}>
                <UiTableCell>
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-surface-subtle">
                      <Image
                        src={product.image}
                        alt={locale === "ar" ? product.nameAr : product.nameEn}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-bold text-fg-primary max-w-[240px]">
                        {locale === "ar" ? product.nameAr : product.nameEn}
                      </p>
                      <p className="text-xs text-fg-muted">
                        {locale === "ar" ? product.unitAr : product.unitEn}
                      </p>
                    </div>
                  </div>
                </UiTableCell>
                <UiTableCell className="font-mono text-xs">{product.sku}</UiTableCell>
                <UiTableCell>
                  <div className="flex gap-1 flex-wrap">
                    {product.branchIds.map((b) => (
                      <UiBadge key={b} variant={b === "al-souq" ? "souq" : "atara"}>
                        {tBranch(`${b}.short`)}
                      </UiBadge>
                    ))}
                  </div>
                </UiTableCell>
                <UiTableCell className="font-bold text-brand-primary">
                  {formatPrice(product.price, locale)}
                </UiTableCell>
                <UiTableCell>
                  <UiBadge
                    variant={
                      product.stockStatus === "in_stock"
                        ? "success"
                        : product.stockStatus === "low_stock"
                        ? "warning"
                        : "danger"
                    }
                  >
                    {product.mockStockQty}
                  </UiBadge>
                </UiTableCell>
                <UiTableCell>
                  <UiButton variant="outline" size="xs" onClick={() => openEdit(product)}>
                    <Pencil className="h-3.5 w-3.5" />
                    <span>{locale === "ar" ? "تعديل" : "Edit"}</span>
                  </UiButton>
                </UiTableCell>
              </UiTableRow>
            ))}
          </UiTableBody>
        </UiTable>
      )}

      <UiDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title={editing ? t("editProduct") : t("addProduct")}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <UiFormField label={locale === "ar" ? "الاسم بالعربية" : "Arabic Name"} required>
            <UiInput value={nameAr} onChange={(e) => setNameAr(e.target.value)} required />
          </UiFormField>
          <UiFormField label={locale === "ar" ? "الاسم بالإنجليزية" : "English Name"} required>
            <UiInput value={nameEn} onChange={(e) => setNameEn(e.target.value)} required />
          </UiFormField>
          <div className="grid grid-cols-2 gap-3">
            <UiFormField label={locale === "ar" ? "السعر (ج.م)" : "Price (EGP)"} required>
              <UiInput
                type="number"
                min={1}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </UiFormField>
            <UiFormField label="SKU" required>
              <UiInput value={sku} onChange={(e) => setSku(e.target.value)} required />
            </UiFormField>
          </div>
          <UiFormField label={locale === "ar" ? "القسم" : "Category"}>
            <UiSelect value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {locale === "ar" ? c.nameAr : c.nameEn}
                </option>
              ))}
            </UiSelect>
          </UiFormField>
          <div className="flex justify-end gap-2 pt-2">
            <UiButton type="button" variant="outline" onClick={() => setDialogOpen(false)}>
              {locale === "ar" ? "إلغاء" : "Cancel"}
            </UiButton>
            <UiButton type="submit" variant="primary">
              {locale === "ar" ? "حفظ" : "Save"}
            </UiButton>
          </div>
        </form>
      </UiDialog>
    </div>
  );
}
