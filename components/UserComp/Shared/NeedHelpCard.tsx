"use client";

import React from "react";
import { FiChevronRight, FiHeadphones, FiPhone } from "react-icons/fi";
import { FaTelegramPlane, FaViber, FaWhatsapp } from "react-icons/fa";
import { getDictionary } from "@/shared/utils/getDictionary";
import { useWhatsAppModalStore } from "@/features/whatsapp/whatsappModalStore";
import { cleanWhatsAppPhone } from "@/features/whatsapp/useWhatsAppConfig";
import { usePublicContactSettings } from "@/features/siteSettings/usePublicContactSettings";

interface NeedHelpCardProps {
  className?: string;
  telegramLink?: string;
  locale?: string;
  title?: string;
  subtitle?: string;
  layout?: "stacked" | "inline";
}

export function NeedHelpCard({
  className = "",
  telegramLink,
  locale = "en",
  title,
  subtitle,
  layout = "stacked",
}: NeedHelpCardProps) {
  const dict = getDictionary(locale);
  const defaultTitle = dict.groupExcursions?.details?.sidebar?.needHelp || "Need Help ?";
  const defaultSubtitle = dict.groupExcursions?.details?.sidebar?.contactUsForHelp || "contact us for Help ?";
  const headerTitle = title || defaultTitle;
  const headerSubtitle = subtitle || defaultSubtitle;

  const contactSettings = usePublicContactSettings();
  const callPhone = cleanWhatsAppPhone(contactSettings.phone);
  const phone = cleanWhatsAppPhone(contactSettings.whatsapp);
  const openWhatsAppModal = useWhatsAppModalStore((s) => s.openWhatsAppModal);

  const tgHref = telegramLink || contactSettings.socials.telegram;
  const vbHref = `viber://chat?number=${encodeURIComponent(`+${phone}`)}`;

  if (layout === "inline") {
    return (
      <div
        className={`w-full py-5 px-4 sm:px-6 font-poppins select-none ${className}`}
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center gap-4">
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-2 text-[#0E4A68]">
              <FiHeadphones className="h-5 w-5 text-[#D48C28]" />
              <h3 className="text-lg sm:text-xl font-bold leading-tight">
                {headerTitle}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#64748B]">{headerSubtitle}</p>
          </div>

          <div className="grid w-full max-w-2xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {phone && (
              <button
                type="button"
                onClick={() => openWhatsAppModal()}
                className="w-full py-2.5 px-4 rounded-[8px] flex items-center justify-center gap-2 text-white font-semibold text-xs sm:text-sm hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer shadow-sm whitespace-nowrap"
                style={{ background: "#17DB55" }}
              >
                <FaWhatsapp size={17} />
                <span>WhatsApp</span>
              </button>
            )}

            {tgHref && (
              <a
                href={tgHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-[8px] flex items-center justify-center gap-2 text-white font-semibold text-xs sm:text-sm hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer shadow-sm whitespace-nowrap"
                style={{ background: "#0E4A68" }}
              >
                <FaTelegramPlane size={17} />
                <span>Telegram</span>
              </a>
            )}

            {phone && (
              <a
                href={vbHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-[8px] flex items-center justify-center gap-2 text-white font-semibold text-xs sm:text-sm hover:bg-[#665CAC] active:scale-[0.99] transition-all cursor-pointer shadow-sm whitespace-nowrap"
                style={{ background: "#7360F2" }}
              >
                <FaViber size={17} />
                <span>Viber</span>
              </a>
            )}

            {callPhone && (
              <a
                href={`tel:+${callPhone}`}
                className="w-full py-2.5 px-4 rounded-[8px] flex items-center justify-center gap-2 text-white font-semibold text-xs sm:text-sm hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer shadow-sm whitespace-nowrap"
                style={{ background: "#D48C28" }}
              >
                <FiPhone size={15} className="shrink-0" />
                <span>+{callPhone}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full p-4 sm:p-5 font-poppins select-none shadow-sm transition-all ${className}`}
      style={{
        background: "#FFFFFF",
        border: "0.5px solid #888888",
        borderRadius: "10px",
      }}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-[#BBBBBB]/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center border border-[#124885]/20 bg-[#124885]/5 text-[#124885] shrink-0">
            <FiHeadphones size={20} />
          </div>
          <div className="flex flex-col">
            <h4 className="text-[16px] font-bold text-[#124885] leading-tight">
              {headerTitle}
            </h4>
            <span className="text-[12px] text-[#083043] font-normal">
              {headerSubtitle}
            </span>
          </div>
        </div>
        <FiChevronRight size={18} className="text-[#083043]/60 shrink-0" />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2.5 mt-3.5">
        {phone && (
          <button
            type="button"
            onClick={() => openWhatsAppModal()}
            className="w-full py-2.5 px-4 rounded-[8px] flex items-center justify-center gap-2 text-white font-medium text-[13px] sm:text-[14px] hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer shadow-sm"
            style={{ background: "#17DB55" }}
          >
            <FaWhatsapp size={17} />
            <span>WhatsApp</span>
          </button>
        )}

        {tgHref && (
          <a
            href={tgHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-[8px] flex items-center justify-center gap-2 text-white font-medium text-[13px] sm:text-[14px] hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer shadow-sm"
            style={{ background: "#0E4A68" }}
          >
            <FaTelegramPlane size={17} />
            <span>Telegram</span>
          </a>
        )}

        {phone && (
          <a
            href={vbHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-[8px] flex items-center justify-center gap-2 text-white font-medium text-[13px] sm:text-[14px] hover:bg-[#665CAC] active:scale-[0.99] transition-all cursor-pointer shadow-sm"
            style={{ background: "#7360F2" }}
          >
            <FaViber size={17} />
            <span>Viber</span>
          </a>
        )}
        {callPhone && (
          <a
            href={`tel:+${callPhone}`}
            className="w-full py-2.5 px-4 rounded-[8px] flex items-center justify-center gap-2 text-white font-medium text-[13px] sm:text-[14px] hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer shadow-sm"
            style={{ background: "#D48C28" }}
          >
            <FiPhone size={15} className="shrink-0" />
            <span>+{callPhone}</span>
          </a>
        )}
      </div>
    </div>
  );
}

export default NeedHelpCard;
