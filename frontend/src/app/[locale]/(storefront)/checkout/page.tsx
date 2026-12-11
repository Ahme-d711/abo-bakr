"use client";

import * as React from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Banknote, CheckCircle2, Info, ShoppingBag } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import type { BranchCode, Locale } from "@/types";
import { Link, useRouter } from "@/i18n/navigation";
import { useStore } from "@/components/providers/app-providers";
import { orderService } from "@/services";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";
import {
  UiBadge,
  UiButton,
  UiCard,
  UiCardContent,
  UiCardHeader,
  UiCardTitle,
  UiEmptyState,
  UiFormField,
  UiInput,
  UiSelect,
  UiSeparator,
  UiTextarea,
  uiButtonVariants,
} from "@/components/ui";
import {
  Breadcrumbs,
  CartSummary,
  HomeGridBackground,
  PageHeroBadge,
} from "@/components/shared";
import { cn } from "@/lib/utils/cn";

export default function CheckoutPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("checkout");
  const tCart = useTranslations("cart");
  const tBranch = useTranslations("branches");
  const tNav = useTranslations("nav");
  const router = useRouter();

  const {
    cart,
    cartSubtotal,
    deliveryFee,
    cartTotal,
    selectedBranch,
    clearCart,
    isHydrated,
  } = useStore();

  const schema = React.useMemo(
    () =>
      z.object({
        fullName: z.string().trim().min(3, t("validation.fullNameRequired")),
        phone: z
          .string()
          .trim()
          .regex(/^(01[0125]\d{8}|\+?201[0125]\d{8})$/, t("validation.phoneInvalid")),
        secondaryPhone: z.string().trim().optional(),
        city: z.string().trim().min(2, t("validation.cityRequired")),
        area: z.string().trim().min(2, t("validation.areaRequired")),
        address: z.string().trim().min(10, t("validation.addressRequired")),
        deliveryInstructions: z.string().trim().optional(),
        notes: z.string().trim().optional(),
        branchId: z.enum(["al-souq", "al-atara"]),
      }),
    [t]
  );

  type CheckoutFormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      phone: "",
      secondaryPhone: "",
      city: locale === "ar" ? "القاهرة" : "Cairo",
      area: "",
      address: "",
      deliveryInstructions: "",
      notes: "",
      branchId: selectedBranch === "al-atara" ? "al-atara" : "al-souq",
    },
  });

  const chosenBranch = watch("branchId");

  const onSubmit = async (values: CheckoutFormValues) => {
    if (cart.length === 0) return;
    try {
      const order = await orderService.createOrder({
        branchId: values.branchId as BranchCode,
        items: cart,
        customer: {
          fullName: values.fullName,
          phone: values.phone,
          secondaryPhone: values.secondaryPhone || undefined,
          city: values.city,
          area: values.area,
          address: values.address,
          deliveryInstructions: values.deliveryInstructions || undefined,
          notes: values.notes || undefined,
        },
      });
      clearCart();
      toast.success(
        locale === "ar"
          ? `تم تسجيل الطلب ${order.orderNumber} بنجاح`
          : `Order ${order.orderNumber} confirmed`
      );
      router.push(`/order-confirmation?order=${encodeURIComponent(order.orderNumber)}`);
    } catch {
      toast.error(
        locale === "ar" ? "حدث خطأ أثناء تسجيل الطلب" : "Failed to submit demo order"
      );
    }
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-96 animate-pulse rounded-2xl bg-surface-subtle" />
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <UiEmptyState
          icon={<ShoppingBag className="h-7 w-7" />}
          title={tCart("emptyTitle")}
          description={tCart("emptyDesc")}
          action={
            <Link
              href="/shop"
              className={cn(uiButtonVariants({ variant: "primary", size: "lg" }))}
            >
              {tCart("continueShopping")}
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="relative bg-canvas">
      <HomeGridBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: tNav("home"), href: "/" },
            { label: tCart("title"), href: "/cart" },
            { label: t("title") },
          ]}
        />

        <PageHeroBadge
          icon={<Banknote className="h-3.5 w-3.5 text-brand-accent" />}
          label="إتمام الطلب • الدفع عند الاستلام"
          className="mb-4"
        />

        <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-fg-primary">
          {t("title")}
        </h1>
        <p className="mt-1 text-sm text-fg-secondary">{t("subtitle")}</p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        {/* Left: Form Sections */}
        <div className="lg:col-span-8 space-y-6">
          {/* Demo Banner */}
          <div className="flex items-start gap-3 rounded-2xl border border-brand-accent/30 bg-brand-accent-soft/50 p-4 text-xs sm:text-sm text-fg-primary">
            <Info className="h-4 w-4 text-brand-accent shrink-0 mt-0.5" />
            <span>{t("demoWarning")}</span>
          </div>

          {/* 1. Fulfillment Branch */}
          <UiCard>
            <UiCardHeader>
              <UiCardTitle>{t("branchSection")}</UiCardTitle>
            </UiCardHeader>
            <UiCardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(["al-souq", "al-atara"] as const).map((branchId) => {
                const active = chosenBranch === branchId;
                return (
                  <button
                    key={branchId}
                    type="button"
                    onClick={() => setValue("branchId", branchId)}
                    className={cn(
                      "flex items-start justify-between gap-3 rounded-xl border p-4 text-start transition-all cursor-pointer",
                      active
                        ? "border-brand-primary bg-brand-primary-soft/50 ring-1 ring-brand-primary"
                        : "border-border bg-surface hover:border-border-strong"
                    )}
                  >
                    <div>
                      <p className="text-sm font-bold text-fg-primary">
                        {tBranch(`${branchId}.name`)}
                      </p>
                      <p className="mt-1 text-xs text-fg-muted">
                        {tBranch(`${branchId}.tagline`)}
                      </p>
                    </div>
                    {active && (
                      <CheckCircle2 className="h-5 w-5 text-brand-primary shrink-0" />
                    )}
                  </button>
                );
              })}
            </UiCardContent>
          </UiCard>

          {/* 2. Customer Information */}
          <UiCard>
            <UiCardHeader>
              <UiCardTitle>{t("customerSection")}</UiCardTitle>
            </UiCardHeader>
            <UiCardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <UiFormField
                label={t("fullName")}
                htmlFor="fullName"
                required
                error={errors.fullName?.message}
                className="sm:col-span-2"
              >
                <UiInput
                  id="fullName"
                  placeholder={t("fullNamePlaceholder")}
                  hasError={Boolean(errors.fullName)}
                  {...register("fullName")}
                />
              </UiFormField>

              <UiFormField
                label={t("phone")}
                htmlFor="phone"
                required
                error={errors.phone?.message}
              >
                <UiInput
                  id="phone"
                  type="tel"
                  dir="ltr"
                  placeholder={t("phonePlaceholder")}
                  hasError={Boolean(errors.phone)}
                  {...register("phone")}
                />
              </UiFormField>

              <UiFormField
                label={t("secondaryPhone")}
                htmlFor="secondaryPhone"
                error={errors.secondaryPhone?.message}
              >
                <UiInput
                  id="secondaryPhone"
                  type="tel"
                  dir="ltr"
                  placeholder={t("secondaryPhonePlaceholder")}
                  {...register("secondaryPhone")}
                />
              </UiFormField>
            </UiCardContent>
          </UiCard>

          {/* 3. Delivery Address */}
          <UiCard>
            <UiCardHeader>
              <UiCardTitle>{t("addressSection")}</UiCardTitle>
            </UiCardHeader>
            <UiCardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <UiFormField
                label={t("city")}
                htmlFor="city"
                required
                error={errors.city?.message}
              >
                <UiSelect
                  id="city"
                  hasError={Boolean(errors.city)}
                  {...register("city")}
                >
                  {siteConfig.egyptCities.map((c) => {
                    const label = locale === "ar" ? c.ar : c.en;
                    return (
                      <option key={c.en} value={label}>
                        {label}
                      </option>
                    );
                  })}
                </UiSelect>
              </UiFormField>

              <UiFormField
                label={t("area")}
                htmlFor="area"
                required
                error={errors.area?.message}
              >
                <UiInput
                  id="area"
                  placeholder={t("areaPlaceholder")}
                  hasError={Boolean(errors.area)}
                  {...register("area")}
                />
              </UiFormField>

              <UiFormField
                label={t("address")}
                htmlFor="address"
                required
                error={errors.address?.message}
                className="sm:col-span-2"
              >
                <UiTextarea
                  id="address"
                  placeholder={t("addressPlaceholder")}
                  hasError={Boolean(errors.address)}
                  {...register("address")}
                />
              </UiFormField>

              <UiFormField
                label={t("deliveryInstructions")}
                htmlFor="deliveryInstructions"
                className="sm:col-span-2"
              >
                <UiInput
                  id="deliveryInstructions"
                  placeholder={t("deliveryInstructionsPlaceholder")}
                  {...register("deliveryInstructions")}
                />
              </UiFormField>

              <UiFormField
                label={t("notes")}
                htmlFor="notes"
                className="sm:col-span-2"
              >
                <UiTextarea
                  id="notes"
                  placeholder={t("notesPlaceholder")}
                  {...register("notes")}
                />
              </UiFormField>
            </UiCardContent>
          </UiCard>

          {/* 4. Payment Method — CASH ON DELIVERY ONLY */}
          <UiCard className="border-brand-primary/40">
            <UiCardHeader>
              <UiCardTitle>{t("paymentSection")}</UiCardTitle>
            </UiCardHeader>
            <UiCardContent>
              <div className="flex items-start gap-4 rounded-xl border-2 border-brand-primary bg-brand-primary-soft/40 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-brand-primary-fg">
                  <Banknote className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-fg-primary">{t("codTitle")}</p>
                    <UiBadge variant="solidPrimary">COD</UiBadge>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-fg-secondary leading-relaxed">
                    {t("codDesc")}
                  </p>
                </div>
              </div>
            </UiCardContent>
          </UiCard>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-4 space-y-5">
          <UiCard>
            <UiCardHeader>
              <UiCardTitle>{t("orderSummary")}</UiCardTitle>
            </UiCardHeader>
            <UiCardContent className="space-y-3">
              <ul className="space-y-3 max-h-72 overflow-y-auto pe-1">
                {cart.map((item) => {
                  const name = locale === "ar" ? item.nameAr : item.nameEn;
                  return (
                    <li key={item.productId} className="flex items-center gap-3">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-surface-subtle">
                        <Image
                          src={item.image}
                          alt={name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-xs font-bold text-fg-primary">
                          {name}
                        </p>
                        <p className="text-[11px] text-fg-muted">
                          × {item.quantity}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-brand-primary shrink-0">
                        {formatPrice(item.price * item.quantity, locale)}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <UiSeparator />
            </UiCardContent>
          </UiCard>

          <CartSummary
            subtotal={cartSubtotal}
            deliveryFee={deliveryFee}
            total={cartTotal}
            action={
              <UiButton
                type="submit"
                variant="primary"
                size="lg"
                isLoading={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? t("submitting") : t("placeOrder")}
              </UiButton>
            }
          />
        </div>
      </form>
      </div>
    </div>
  );
}
