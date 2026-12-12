"use client";

import * as React from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CheckCircle2,
  Info,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  User,
} from "lucide-react";
import { motion } from "motion/react";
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
  UiDropdownSelect,
  UiEmptyState,
  UiFormField,
  UiInput,
  UiTextarea,
  uiButtonVariants,
} from "@/components/ui";
import {
  Breadcrumbs,
  CartSummary,
  HomeGridBackground,
  PageHeroBadge,
} from "@/components/shared";
import { smoothEase } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils/cn";

export default function CheckoutPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("checkout");
  const tCart = useTranslations("cart");
  const tBranch = useTranslations("branches");
  const tNav = useTranslations("nav");
  const router = useRouter();
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;

  const {
    cart,
    cartCount,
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
  const chosenCity = watch("city");

  const cityOptions = React.useMemo(
    () =>
      siteConfig.egyptCities.map((c) => {
        const label = locale === "ar" ? c.ar : c.en;
        return { value: label, label };
      }),
    [locale]
  );

  const steps = [
    { num: 1, label: "سلة التسوق", active: false, done: true },
    { num: 2, label: "بيانات التوصيل", active: true, done: false },
    { num: 3, label: "تأكيد الطلب", active: false, done: false },
  ];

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
        <div className="h-96 animate-pulse rounded-3xl bg-surface-subtle" />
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
              className={cn(
                uiButtonVariants({ variant: "primary", size: "lg" }),
                "rounded-full px-8"
              )}
            >
              {tCart("continueShopping")}
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="relative bg-canvas overflow-x-clip">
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

        {/* Header + 3-Step Purchase Flow Indicator */}
        <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <PageHeroBadge
              icon={<Banknote className="h-3.5 w-3.5 text-brand-accent" />}
              label="إتمام الطلب • الدفع عند الاستلام"
              className="mb-4"
            />
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-fg-primary">
              {t("title")}
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-fg-secondary">
              {t("subtitle")}
            </p>
          </div>

          {/* 3-Step Flow Stepper */}
          <div className="w-full lg:w-auto flex items-center justify-between sm:justify-start gap-1.5 sm:gap-3 rounded-2xl border border-border bg-surface/90 px-3 py-2.5 sm:p-2.5 shadow-xs backdrop-blur-sm">
            {steps.map((step, idx) => (
              <div
                key={step.num}
                className={cn(
                  "flex items-center gap-1.5 sm:gap-2",
                  idx < steps.length - 1 && "flex-1 sm:flex-none"
                )}
              >
                <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 shrink-0">
                  <span
                    className={cn(
                      "flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full text-[11px] sm:text-xs font-extrabold",
                      step.done
                        ? "bg-status-success text-white"
                        : step.active
                        ? "bg-brand-primary text-brand-primary-fg shadow-xs"
                        : "bg-surface-muted text-fg-muted"
                    )}
                  >
                    {step.done ? <Check className="h-3.5 w-3.5" /> : step.num}
                  </span>
                  <span
                    className={cn(
                      "text-[11px] sm:text-xs font-bold whitespace-nowrap",
                      step.active || step.done ? "text-fg-primary" : "text-fg-muted"
                    )}
                  >
                    {step.label}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <span
                    className={cn(
                      "h-px flex-1 min-w-3 sm:w-6 sm:flex-none",
                      step.done ? "bg-status-success/60" : "bg-border-default"
                    )}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Main Column: Numbered Editorial Form Sections */}
          <div className="lg:col-span-8 space-y-6">
            {/* Demo Notice Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: smoothEase }}
              className="flex items-start gap-3 rounded-2xl border border-brand-accent/30 bg-brand-accent-soft/55 px-4 py-3.5 text-xs sm:text-sm text-fg-primary shadow-xs"
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-brand-accent/15 text-brand-accent">
                <Info className="h-4 w-4" />
              </div>
              <span className="leading-relaxed pt-0.5">{t("demoWarning")}</span>
            </motion.div>

            {/* 01. Fulfillment Branch */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.04, ease: smoothEase }}
              className="rounded-3xl border border-border bg-surface p-5 sm:p-6 shadow-xs"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-primary-soft text-brand-primary">
                  <Store className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold tracking-wide text-brand-accent">
                    الخطوة 01
                  </span>
                  <h2 className="text-base sm:text-lg font-extrabold text-fg-primary">
                    {t("branchSection")}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {(["al-souq", "al-atara"] as const).map((branchId) => {
                  const active = chosenBranch === branchId;
                  return (
                    <button
                      key={branchId}
                      type="button"
                      onClick={() => setValue("branchId", branchId)}
                      className={cn(
                        "group relative flex items-start justify-between gap-3 rounded-2xl border-2 p-4 text-start transition-all duration-200 cursor-pointer",
                        active
                          ? "border-brand-primary bg-brand-primary-soft/45 shadow-sm"
                          : "border-border bg-surface-subtle/50 hover:border-brand-primary/40 hover:bg-surface"
                      )}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-extrabold text-fg-primary">
                            {tBranch(`${branchId}.name`)}
                          </p>
                          {active && (
                            <span className="rounded-full bg-brand-primary/15 px-2 py-0.5 text-[10px] font-bold text-brand-primary">
                              مختار
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-xs text-fg-muted leading-relaxed">
                          {tBranch(`${branchId}.tagline`)}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all",
                          active
                            ? "border-brand-primary bg-brand-primary text-brand-primary-fg scale-105"
                            : "border-border-strong bg-surface text-transparent"
                        )}
                      >
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.section>

            {/* 02. Customer Information */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.08, ease: smoothEase }}
              className="rounded-3xl border border-border bg-surface p-5 sm:p-6 shadow-xs"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-primary-soft text-brand-primary">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold tracking-wide text-brand-accent">
                    الخطوة 02
                  </span>
                  <h2 className="text-base sm:text-lg font-extrabold text-fg-primary">
                    {t("customerSection")}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                    className="h-11 rounded-xl"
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
                    placeholder={t("phonePlaceholder")}
                    hasError={Boolean(errors.phone)}
                    className="h-11 rounded-xl"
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
                    placeholder={t("secondaryPhonePlaceholder")}
                    className="h-11 rounded-xl"
                    {...register("secondaryPhone")}
                  />
                </UiFormField>
              </div>
            </motion.section>

            {/* 03. Delivery Address */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.12, ease: smoothEase }}
              className="rounded-3xl border border-border bg-surface p-5 sm:p-6 shadow-xs"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-primary-soft text-brand-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold tracking-wide text-brand-accent">
                    الخطوة 03
                  </span>
                  <h2 className="text-base sm:text-lg font-extrabold text-fg-primary">
                    {t("addressSection")}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <UiFormField
                  label={t("city")}
                  htmlFor="city"
                  required
                  error={errors.city?.message}
                >
                  <UiDropdownSelect
                    value={chosenCity}
                    onValueChange={(val) =>
                      setValue("city", val, { shouldValidate: true })
                    }
                    options={cityOptions}
                    ariaLabel={t("city")}
                    hasError={Boolean(errors.city)}
                    className="h-11"
                  />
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
                    className="h-11 rounded-xl"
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
                    className="rounded-xl"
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
                    className="h-11 rounded-xl"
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
                    className="rounded-xl"
                    {...register("notes")}
                  />
                </UiFormField>
              </div>
            </motion.section>

            {/* 04. Payment Method — CASH ON DELIVERY ONLY */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.16, ease: smoothEase }}
              className="rounded-3xl border border-brand-primary/35 bg-surface p-5 sm:p-6 shadow-xs"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-primary text-brand-primary-fg shadow-xs">
                  <Banknote className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold tracking-wide text-brand-accent">
                    الخطوة 04
                  </span>
                  <h2 className="text-base sm:text-lg font-extrabold text-fg-primary">
                    {t("paymentSection")}
                  </h2>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl border-2 border-brand-primary bg-brand-primary-soft/40 p-4 sm:p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-primary text-brand-primary-fg shadow-sm">
                    <Banknote className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-base font-extrabold text-fg-primary">
                        {t("codTitle")}
                      </p>
                      <UiBadge variant="solidPrimary" className="rounded-full">
                        COD
                      </UiBadge>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-fg-secondary leading-relaxed">
                      {t("codDesc")}
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1 text-[11px] font-bold text-fg-primary border border-border/70">
                        <CheckCircle2 className="h-3.5 w-3.5 text-status-success" />
                        <span>بدون رسوم إضافية</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1 text-[11px] font-bold text-fg-primary border border-border/70">
                        <ShieldCheck className="h-3.5 w-3.5 text-brand-primary" />
                        <span>راجع طلبك قبل الدفع</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          </div>

          {/* Sticky Sidebar: Items Preview + CartSummary */}
          <div className="lg:col-span-4 space-y-5">
            <div className="lg:sticky lg:top-24 space-y-5">
              {/* Items Preview Card */}
              <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
                <div className="flex items-center justify-between border-b border-border/80 px-5 py-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-brand-accent" />
                    <h3 className="text-base font-extrabold text-fg-primary">
                      {t("orderSummary")}
                    </h3>
                    <UiBadge variant="neutral" className="text-[11px]">
                      {cartCount}
                    </UiBadge>
                  </div>
                  <Link
                    href="/cart"
                    className="text-xs font-bold text-brand-primary hover:underline"
                  >
                    تعديل السلة
                  </Link>
                </div>

                <ul className="divide-y divide-border/60 max-h-72 overflow-y-auto px-5 py-2">
                  {cart.map((item) => {
                    const name = locale === "ar" ? item.nameAr : item.nameEn;
                    const unit = locale === "ar" ? item.unitAr : item.unitEn;
                    return (
                      <li
                        key={item.productId}
                        className="flex items-center gap-3 py-3"
                      >
                        <div className="relative h-14 w-14 shrink-0">
                          <div className="relative h-full w-full overflow-hidden rounded-xl bg-surface-subtle ring-1 ring-border/60">
                            <Image
                              src={item.image}
                              alt={name}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                          <span className="absolute -top-1.5 -start-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-primary px-1 text-[10px] font-extrabold text-brand-primary-fg shadow-xs">
                            {item.quantity}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="truncate text-xs font-extrabold text-fg-primary">
                            {name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-fg-muted truncate">
                            {unit}
                          </p>
                        </div>
                        <span className="text-xs font-black text-brand-primary shrink-0 tabular-nums">
                          {formatPrice(item.price * item.quantity, locale)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Totals & Submit Button */}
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
                    className="w-full rounded-full group/submit"
                  >
                    <span>
                      {isSubmitting ? t("submitting") : t("placeOrder")}
                    </span>
                    {!isSubmitting && (
                      <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover/submit:-translate-x-1" />
                    )}
                  </UiButton>
                }
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
