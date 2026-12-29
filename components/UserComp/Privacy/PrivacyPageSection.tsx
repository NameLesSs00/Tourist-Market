"use client";

import React from "react";
import Link from "next/link";
import {
  FiAlertCircle,
  FiArrowLeft,
  FiCheckCircle,
  FiClock,
  FiFileText,
  FiLock,
  FiMail,
  FiPhone,
  FiRefreshCw,
  FiShare2,
  FiShield,
  FiSliders,
  FiUser,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import type { IconType } from "react-icons";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { cleanWhatsAppPhone } from "@/features/whatsapp/useWhatsAppConfig";
import { usePublicContactSettings } from "@/features/siteSettings/usePublicContactSettings";
import { useWhatsAppModalStore } from "@/features/whatsapp/whatsappModalStore";

interface PrivacyPageSectionProps {
  locale?: string;
}

const SECTION_ICONS: Record<string, IconType> = {
  introduction: FiShield,
  collection: FiFileText,
  usage: FiCheckCircle,
  protection: FiLock,
  sharing: FiShare2,
  cookies: FiSliders,
  rights: FiUser,
  retention: FiClock,
  changes: FiRefreshCw,
  important: FiAlertCircle,
};

export function PrivacyPageSection({ locale = "en" }: PrivacyPageSectionProps) {
  const dict = useClientDictionary();
  const p = dict.privacy;
  const contactSettings = usePublicContactSettings();
  const openWhatsAppModal = useWhatsAppModalStore((s) => s.openWhatsAppModal);
  const phone = cleanWhatsAppPhone(contactSettings.phone);
  const whatsapp = cleanWhatsAppPhone(contactSettings.whatsapp);

  return (
    <div className="w-full min-h-screen bg-[#FFF8ED] py-10 sm:py-14 font-poppins text-[#1E293B]">
      <div className="mx-auto w-full max-w-[960px] px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Back Link */}
        <div>
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 text-base text-[#0E4A68] hover:text-[#D48C28] font-medium transition-colors"
          >
            <FiArrowLeft className="h-4.5 w-4.5" />
            <span>{p.backToHome}</span>
          </Link>
        </div>

        {/* Header Card */}
        <div className="rounded-2xl border border-[#08395220] bg-white p-7 sm:p-10 shadow-xs">
          <span className="inline-block rounded-full bg-[#0E4A68]/10 px-4 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0E4A68]">
            {contactSettings.brandName}
          </span>
          <h1 className="mt-4 text-3xl sm:text-[42px] font-bold text-[#083952] tracking-tight leading-tight">
            {p.metadataTitle}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#475569] leading-relaxed">
            {p.subtitle}
          </p>
        </div>

        {/* Policy Sections */}
        <div className="space-y-5">
          {p.sections.map((section) => {
            const Icon = SECTION_ICONS[section.id] || FiShield;
            const isImportant = section.id === "important";
            const bodyText = section.body.replace(
              "{brand}",
              contactSettings.brandName
            );
            const items = "items" in section ? section.items : undefined;

            return (
              <section
                key={section.id}
                className={`rounded-2xl border p-6 sm:p-9 shadow-xs ${
                  isImportant
                    ? "border-[#D48C28]/50 bg-[#FFFBF2]"
                    : "border-[#0839521A] bg-white"
                }`}
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      isImportant
                        ? "bg-[#D48C28]/20 text-[#B9741A]"
                        : "bg-[#0E4A68]/10 text-[#0E4A68]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#083952]">
                    {section.title}
                  </h2>
                </div>

                <p className="text-base sm:text-[17px] text-[#334155] leading-relaxed">
                  {bodyText}
                </p>

                {Array.isArray(items) && items.length > 0 && (
                  <ul className="mt-4 space-y-2.5">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-base sm:text-[16.5px] text-[#334155] leading-relaxed"
                      >
                        <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#D48C28]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>

        {/* Contact Us About Privacy */}
        <section className="rounded-2xl border border-[#0E4A6826] bg-[#0E4A68] p-7 sm:p-9 text-white shadow-sm">
          <h2 className="text-2xl sm:text-[26px] font-bold">{p.contactTitle}</h2>
          <p className="mt-2.5 text-base text-white/85 leading-relaxed max-w-2xl">
            {p.contactDesc}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            {contactSettings.email && (
              <a
                href={`mailto:${contactSettings.email}`}
                className="inline-flex items-center gap-2.5 rounded-xl bg-white/15 px-5 py-3 text-sm sm:text-base font-semibold text-white hover:bg-white/25 transition"
              >
                <FiMail className="h-4.5 w-4.5 text-[#F4DAB6]" />
                <span>{contactSettings.email}</span>
              </a>
            )}

            {phone && (
              <a
                href={`tel:+${phone}`}
                className="inline-flex items-center gap-2.5 rounded-xl bg-white/15 px-5 py-3 text-sm sm:text-base font-semibold text-white hover:bg-white/25 transition"
              >
                <FiPhone className="h-4.5 w-4.5 text-[#F4DAB6]" />
                <span>+{phone}</span>
              </a>
            )}

            {whatsapp && (
              <button
                type="button"
                onClick={() => openWhatsAppModal()}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#17DB55] px-5 py-3 text-sm sm:text-base font-semibold text-white hover:opacity-95 transition cursor-pointer"
              >
                <FaWhatsapp className="h-5 w-5" />
                <span>{p.whatsappCta}</span>
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default PrivacyPageSection;
