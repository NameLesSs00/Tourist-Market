"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiPhone } from "react-icons/fi";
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

  return (
    <div className="w-full max-w-[1200px] mx-auto my-8 sm:my-10 font-poppins">
      <div className="py-4 sm:py-6 px-4 flex flex-col items-center justify-center text-center gap-4 sm:gap-5">
        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#0E4A68]">
          {t.contactUs}
        </h3>

        {/* Action Buttons Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 w-full max-w-2xl mx-auto">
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
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-white font-semibold text-xs sm:text-sm transition-colors duration-200 hover:brightness-105 shadow-sm cursor-pointer whitespace-nowrap"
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
              backgroundColor: "#7360F2",
              borderRadius: "5px",
            }}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-white font-semibold text-xs sm:text-sm transition-colors duration-200 hover:brightness-105 shadow-sm whitespace-nowrap"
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
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-white font-semibold text-xs sm:text-sm transition-colors duration-200 hover:brightness-105 shadow-sm whitespace-nowrap"
          >
            <FaTelegramPlane className="w-4 h-4 shrink-0" />
            <span>Telegram</span>
          </motion.a>}

          {/* Phone */}
          {phone && (
            <motion.a
              href={`tel:+${phone}`}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                backgroundColor: "#D48C28",
                borderRadius: "5px",
              }}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-white font-semibold text-xs sm:text-sm transition-colors duration-200 hover:brightness-110 shadow-sm whitespace-nowrap"
            >
              <FiPhone className="w-4 h-4 shrink-0" />
              <span>+{phone}</span>
            </motion.a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ServiceContactUs;
