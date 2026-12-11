"use client";

import * as React from "react";
import {
  CheckCircle2,
  Clock,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  Store,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import type { Locale } from "@/types";
import { siteConfig } from "@/config/site";
import { Breadcrumbs, HomeGridBackground } from "@/components/shared";
import {
  StaggerGrid,
  StaggerItem,
  smoothEase,
} from "@/components/shared/motion-primitives";
import {
  UiBadge,
  UiButton,
  UiCard,
  UiCardContent,
  UiCardHeader,
  UiCardTitle,
  UiFormField,
  UiInput,
  UiTextarea,
} from "@/components/ui";
import { cn } from "@/lib/utils/cn";

export default function ContactPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("contact");
  const tNav = useTranslations("nav");

  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      toast.error("يرجى استكمال الاسم ورقم الهاتف والرسالة");
      return;
    }
    toast.success(t("sentSuccess"));
    setSubmitted(true);
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  const channels = [
    {
      icon: Phone,
      label: t("phone"),
      value: siteConfig.contact.phone,
      dir: "ltr" as const,
      tone: "primary" as const,
    },
    {
      icon: Mail,
      label: t("email"),
      value: siteConfig.contact.email,
      dir: "ltr" as const,
      tone: "accent" as const,
    },
    {
      icon: Clock,
      label: "ساعات العمل",
      value: siteConfig.contact.hoursAr,
      dir: "rtl" as const,
      tone: "primary" as const,
    },
    {
      icon: MapPin,
      label: "نطاق التغطية",
      value: "فرع السوق وفرع العطارة — القاهرة والجيزة",
      dir: "rtl" as const,
      tone: "accent" as const,
    },
  ];

  return (
    <div className="relative bg-canvas">
      <HomeGridBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: tNav("home"), href: "/" },
            { label: tNav("contact") },
          ]}
        />

        {/* Kinetic Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: smoothEase }}
          className="max-w-2xl space-y-3"
        >
          <div className="relative inline-flex overflow-hidden rounded-full p-[1.5px] shadow-xs">
            <span
              aria-hidden="true"
              className="animate-beam-spin absolute inset-[-120%] bg-[conic-gradient(from_0deg,transparent_0_230deg,var(--brand-accent)_300deg,var(--brand-primary)_360deg)]"
            />
            <span className="relative inline-flex items-center gap-2 rounded-full bg-surface px-4 py-1.5 text-xs font-extrabold text-fg-primary">
              <Headphones className="h-3.5 w-3.5 text-brand-accent" />
              <span>{t("eyebrow")}</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-fg-primary">
            {t("title")}
          </h1>
          <p className="text-sm sm:text-base text-fg-secondary leading-relaxed">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Main 12-Col Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: smoothEase }}
            className="lg:col-span-7"
          >
            <UiCard className="overflow-hidden border-border-default shadow-md">
              <UiCardHeader className="border-b border-border bg-surface-subtle/45">
                <UiCardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-brand-accent" />
                  <span>{t("formTitle")}</span>
                </UiCardTitle>
              </UiCardHeader>
              <UiCardContent className="p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4, ease: smoothEase }}
                      className="flex flex-col items-center py-10 text-center space-y-4"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 320, damping: 18 }}
                        className="flex h-16 w-16 items-center justify-center rounded-full bg-status-success-soft text-status-success"
                      >
                        <CheckCircle2 className="h-9 w-9" />
                      </motion.div>
                      <h3 className="text-xl font-extrabold text-fg-primary">
                        تم استلام رسالتك بنجاح!
                      </h3>
                      <p className="max-w-md text-sm text-fg-secondary leading-relaxed">
                        {t("sentSuccess")}
                      </p>
                      <UiButton
                        variant="outline"
                        size="md"
                        onClick={() => setSubmitted(false)}
                        className="rounded-full mt-2"
                      >
                        إرسال رسالة أخرى
                      </UiButton>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <UiFormField label={t("name")} htmlFor="c-name" required>
                          <UiInput
                            id="c-name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="الاسم بالكامل"
                            className="h-11 rounded-xl"
                          />
                        </UiFormField>
                        <UiFormField label={t("phone")} htmlFor="c-phone" required>
                          <UiInput
                            id="c-phone"
                            dir="ltr"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="010xxxxxxxx"
                            className="h-11 rounded-xl"
                          />
                        </UiFormField>
                      </div>
                      <UiFormField label={t("email")} htmlFor="c-email">
                        <UiInput
                          id="c-email"
                          type="email"
                          dir="ltr"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="h-11 rounded-xl"
                        />
                      </UiFormField>
                      <UiFormField label={t("message")} htmlFor="c-msg" required>
                        <UiTextarea
                          id="c-msg"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="اكتب استفسارك أو طلبك الخاص هنا..."
                          className="min-h-[120px] rounded-xl"
                        />
                      </UiFormField>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-block"
                      >
                        <UiButton
                          type="submit"
                          variant="primary"
                          size="lg"
                          className="h-12 rounded-full px-8"
                        >
                          <Send className="h-4 w-4" />
                          <span>{t("send")}</span>
                        </UiButton>
                      </motion.div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </UiCardContent>
            </UiCard>
          </motion.div>

          {/* Animated Direct Channels & Branch Mini-Cards */}
          <div className="lg:col-span-5 space-y-5">
            <StaggerGrid staggerDelay={0.08} className="grid grid-cols-1 gap-3.5">
              {channels.map(({ icon: Icon, label, value, dir, tone }) => {
                const isAccent = tone === "accent";
                return (
                  <StaggerItem key={label}>
                    <motion.div
                      whileHover={{ x: -5 }}
                      transition={{ type: "spring", stiffness: 340, damping: 24 }}
                      className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 shadow-xs transition-colors hover:border-brand-primary/45 hover:shadow-md"
                    >
                      <span
                        className={cn(
                          "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-all duration-300 group-hover:rotate-6 group-hover:scale-110",
                          isAccent
                            ? "bg-brand-accent-soft text-brand-accent group-hover:bg-brand-accent group-hover:text-white"
                            : "bg-brand-primary-soft text-brand-primary group-hover:bg-brand-primary group-hover:text-brand-primary-fg"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-fg-muted">{label}</p>
                        <p
                          className="mt-0.5 text-sm font-extrabold text-fg-primary break-words"
                          dir={dir}
                        >
                          {value}
                        </p>
                      </div>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>

            {/* Quick Branch Info Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: smoothEase }}
              className="rounded-3xl border border-brand-primary/25 bg-gradient-to-br from-brand-primary-soft/65 via-surface to-brand-accent-soft/40 p-5 space-y-3"
            >
              <div className="flex items-center gap-2 text-sm font-extrabold text-fg-primary">
                <Store className="h-4 w-4 text-brand-primary" />
                <span>فروع سوق أبو بكر في خدمتك</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <UiBadge variant="souq" className="px-3 py-1">
                  فرع السوق: +20 100 245 8891
                </UiBadge>
                <UiBadge variant="atara" className="px-3 py-1">
                  فرع العطارة: +20 100 245 8892
                </UiBadge>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
