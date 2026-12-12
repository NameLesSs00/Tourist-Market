"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaWhatsapp, FaViber, FaTelegramPlane } from "react-icons/fa";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { useWhatsAppModalStore } from "@/features/whatsapp/whatsappModalStore";
import { cleanWhatsAppPhone } from "@/features/whatsapp/useWhatsAppConfig";
import { usePublicContactSettings } from "@/features/siteSettings/usePublicContactSettings";

interface ServiceContactUsProps {
  locale?: string;
}

export function ServiceContactUs({ locale = "en" }: ServiceContactUsProps) {
  const dict = useClientDictionary();
  const t = dict.serviceDetail;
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
    <div className="w-full max-w-[1200px] mx-auto my-8 sm:my-10 font-poppins">
      <div className="py-4 sm:py-6 px-4 flex flex-col items-center justify-center text-center gap-4 sm:gap-5">
        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#0E4A68]">
          {t.contactUs}
        </h3>

        {/* Action Buttons Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3.5 w-full max-w-lg mx-auto">
          {/* WhatsApp */}
          {whatsapp && <motion.button
            type="button"
            onClick={() => openWhatsAppModal({ itemType: "service" })}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              backgroundColor: "#17DB55",
              borderRadius: "5px",
            }}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-5 text-white font-semibold text-xs sm:text-sm transition-colors duration-200 hover:brightness-105 shadow-sm cursor-pointer"
          >
            <FaWhatsapp className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </motion.button>}

          {/* Viber */}
          {whatsapp && <motion.a
            href={`viber://chat?number=${encodeURIComponent(`+${whatsapp}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              backgroundColor: "#59569D",
              borderRadius: "5px",
            }}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-5 text-white font-semibold text-xs sm:text-sm transition-colors duration-200 hover:brightness-105 shadow-sm"
          >
            <FaViber className="w-4 h-4 shrink-0" />
            <span>Viber</span>
          </motion.a>}

          {/* Telegram */}
          {contactSettings.socials.telegram && <motion.a
            href={contactSettings.socials.telegram}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              backgroundColor: "#2FA2D6",
              borderRadius: "5px",
            }}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-5 text-white font-semibold text-xs sm:text-sm transition-colors duration-200 hover:brightness-105 shadow-sm"
          >
            <FaTelegramPlane className="w-4 h-4 shrink-0" />
            <span>Telegram</span>
          </motion.a>}
        </div>

        {/* Working Hours & Phone Info */}
        {contactLine && (
          <p className="text-xs sm:text-sm font-medium text-[#646464] mt-1">
            {contactLine}
          </p>
        )}
      </div>
    </div>
  );
}

export default ServiceContactUs;
