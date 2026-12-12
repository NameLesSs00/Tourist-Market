"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaTelegramPlane, FaViber, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMessageCircle, FiPhone } from "react-icons/fi";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { useWhatsAppModalStore } from "@/features/whatsapp/whatsappModalStore";
import { cleanWhatsAppPhone } from "@/features/whatsapp/useWhatsAppConfig";
import { usePublicContactSettings } from "@/features/siteSettings/usePublicContactSettings";

const channelClass =
  "flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#0839520D] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/30";

export function FloatingContactButton() {
  const [isOpen, setIsOpen] = useState(false);
  const dict = useClientDictionary();
  const footer = dict.footer;
  const openWhatsAppModal = useWhatsAppModalStore((s) => s.openWhatsAppModal);
  const contactSettings = usePublicContactSettings();
  const phone = cleanWhatsAppPhone(contactSettings.phone);
  const whatsapp = cleanWhatsAppPhone(contactSettings.whatsapp);
  const viberHref = `viber://chat?number=${encodeURIComponent(`+${whatsapp}`)}`;

  return (
    <div className="fixed bottom-[92px] right-6 z-50 sm:bottom-[112px] sm:right-8">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            aria-label={footer.contactTitle}
            className="absolute bottom-full right-0 mb-3 flex flex-col items-center gap-1 rounded-2xl bg-white p-2.5 shadow-xl"
          >
            {whatsapp && (
              <button
                type="button"
                onClick={() => openWhatsAppModal()}
                aria-label={footer.contact.whatsAppChat}
                title={footer.contact.whatsAppChat}
                className={channelClass}
              >
                <FaWhatsapp aria-hidden="true" className="h-5 w-5 text-[#25D366]" />
              </button>
            )}
            {whatsapp && (
              <a
                href={viberHref}
                aria-label="Viber"
                title="Viber"
                className={channelClass}
              >
                <FaViber aria-hidden="true" className="h-5 w-5 text-[#7360F2]" />
              </a>
            )}
            {contactSettings.socials.telegram && (
              <a
                href={contactSettings.socials.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                title="Telegram"
                className={channelClass}
              >
                <FaTelegramPlane
                  aria-hidden="true"
                  className="h-5 w-5 text-[#168DE2]"
                />
              </a>
            )}
            {contactSettings.email && (
              <a
                href={`mailto:${contactSettings.email}`}
                aria-label="Email"
                title="Email"
                className={channelClass}
              >
                <FiMail aria-hidden="true" className="h-5 w-5 text-[#E74C3C]" />
              </a>
            )}
            {phone && (
              <a
                href={`tel:+${phone}`}
                aria-label="Call us"
                title="Call us"
                className={channelClass}
              >
                <FiPhone aria-hidden="true" className="h-5 w-5 text-[#2DBD59]" />
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={footer.contactTitle}
        aria-expanded={isOpen}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0AA9E8] text-white shadow-lg shadow-[#0AA9E8]/30 transition-colors hover:bg-[#078FC4] focus:outline-none focus:ring-4 focus:ring-[#0AA9E8]/35 sm:h-16 sm:w-16"
      >
        <FiMessageCircle aria-hidden="true" className="h-7 w-7 sm:h-8 sm:w-8" />
      </motion.button>
    </div>
  );
}

export default FloatingContactButton;
