"use client";

import * as React from "react";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import type { Locale } from "@/types";
import { siteConfig } from "@/config/site";
import { Breadcrumbs, SectionHeader } from "@/components/shared";
import {
  UiButton,
  UiCard,
  UiCardContent,
  UiCardHeader,
  UiCardTitle,
  UiFormField,
  UiInput,
  UiTextarea,
} from "@/components/ui";

export default function ContactPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("contact");
  const tNav = useTranslations("nav");

  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      toast.error(
        locale === "ar"
          ? "يرجى استكمال الاسم ورقم الهاتف والرسالة"
          : "Please fill in your name, phone number, and message"
      );
      return;
    }
    toast.success(t("sentSuccess"));
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs
        locale={locale}
        items={[
          { label: tNav("home"), href: "/" },
          { label: tNav("contact") },
        ]}
      />

      <SectionHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        locale={locale}
        className="mb-8"
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <UiCard className="lg:col-span-7">
          <UiCardHeader>
            <UiCardTitle>{t("formTitle")}</UiCardTitle>
          </UiCardHeader>
          <UiCardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <UiFormField label={t("name")} htmlFor="c-name" required>
                  <UiInput
                    id="c-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </UiFormField>
                <UiFormField label={t("phone")} htmlFor="c-phone" required>
                  <UiInput
                    id="c-phone"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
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
                />
              </UiFormField>
              <UiFormField label={t("message")} htmlFor="c-msg" required>
                <UiTextarea
                  id="c-msg"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </UiFormField>
              <UiButton type="submit" variant="primary" size="lg">
                <Send className="h-4 w-4" />
                <span>{t("send")}</span>
              </UiButton>
            </form>
          </UiCardContent>
        </UiCard>

        <div className="lg:col-span-5 space-y-5">
          <UiCard>
            <UiCardHeader>
              <UiCardTitle>{t("directContact")}</UiCardTitle>
            </UiCardHeader>
            <UiCardContent className="space-y-4 text-sm text-fg-secondary">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary-soft text-brand-primary">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-fg-muted">{t("phone")}</p>
                  <p className="font-bold text-fg-primary" dir="ltr">
                    {siteConfig.contact.phone}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary-soft text-brand-primary">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-fg-muted">{t("email")}</p>
                  <p className="font-bold text-fg-primary" dir="ltr">
                    {siteConfig.contact.email}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary-soft text-brand-primary">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-fg-muted">
                    {locale === "ar" ? "ساعات العمل" : "Working Hours"}
                  </p>
                  <p className="font-semibold text-fg-primary">
                    {locale === "ar"
                      ? siteConfig.contact.hoursAr
                      : siteConfig.contact.hoursEn}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary-soft text-brand-primary">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-fg-muted">
                    {locale === "ar" ? "نطاق التغطية" : "Service Area"}
                  </p>
                  <p className="font-semibold text-fg-primary">
                    {locale === "ar"
                      ? "فرع السوق وفرع العطارة — القاهرة والجيزة"
                      : "Al Souq & Al Atara — Cairo & Giza"}
                  </p>
                </div>
              </div>
            </UiCardContent>
          </UiCard>
        </div>
      </div>
    </div>
  );
}
