"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { getDictionary } from "@/shared/utils/getDictionary";
import { useWhatsAppModalStore } from "@/features/whatsapp/whatsappModalStore";
import { cleanWhatsAppPhone } from "@/features/whatsapp/useWhatsAppConfig";
import { usePublicContactSettings } from "@/features/siteSettings/usePublicContactSettings";

interface TransferContactUsProps {
  locale?: string;
}

export function TransferContactUs({ locale = "en" }: TransferContactUsProps) {
  const dict = getDictionary(locale);
  const t = dict.transfer.contact;
  const openWhatsAppModal = useWhatsAppModalStore((s) => s.openWhatsAppModal);
  const contactSettings = usePublicContactSettings();
  const phone = cleanWhatsAppPhone(contactSettings.phone);
  const whatsapp = cleanWhatsAppPhone(contactSettings.whatsapp);
  const contactLine = [
    phone ? `+${phone}` : "",
    contactSettings.workingHours,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="py-4 md:py-6 text-center space-y-4 font-poppins"
    >
      <h2 className="text-base sm:text-lg font-bold text-[#0E4A68]">
        {t.title}
      </h2>

      {/* Social / Direct chat buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {/* WhatsApp */}
        {whatsapp && <motion.button
          type="button"
          onClick={() => openWhatsAppModal({ itemType: "transfer" })}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[8.38px] bg-[#17DB55] text-white text-xs sm:text-sm font-semibold hover:opacity-95 transition shadow-xs cursor-pointer"
        >
          <span className="relative w-4 h-4 flex items-center justify-center">
            <Image
              src="/transfer/Group.svg"
              alt="WhatsApp"
              width={16}
              height={16}
              className="object-contain"
            />
          </span>
          <span>{t.whatsapp}</span>
        </motion.button>}

        {/* Viber */}
        {whatsapp && <motion.a
          href={`viber://chat?number=${encodeURIComponent(`+${whatsapp}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[8.38px] bg-[#F4F4F4] text-[#0E4A68] text-xs sm:text-sm font-semibold hover:bg-gray-100 transition shadow-xs border-[0.5px] border-[#888888]"
        >
          <span className="relative w-4 h-4 flex items-center justify-center">
            <Image
              src="/transfer/Vector (3).svg"
              alt="Viber"
              width={16}
              height={16}
              className="object-contain"
            />
          </span>
          <span>{t.viber}</span>
        </motion.a>}

        {/* Telegram */}
        {contactSettings.socials.telegram && <motion.a
          href={contactSettings.socials.telegram}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[8.38px] bg-[#1487B8] text-white text-xs sm:text-sm font-semibold hover:opacity-95 transition shadow-xs"
        >
          <span className="relative w-4 h-4 flex items-center justify-center">
            <Image
              src="/transfer/Vector (4).svg"
              alt="Telegram"
              width={16}
              height={16}
              className="object-contain"
            />
          </span>
          <span>{t.telegram}</span>
        </motion.a>}
      </div>

      {/* Contact info subtitle */}
      {contactLine && (
        <div className="text-xs font-semibold text-[#52646B]">
          {contactLine}
        </div>
      )}
    </motion.div>
  );
}

export default TransferContactUs;
