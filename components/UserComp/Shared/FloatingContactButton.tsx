"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone, FiX } from "react-icons/fi";
import { CONTACT } from "@/shared/utils/siteConfig";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { useWhatsAppModalStore } from "@/features/whatsapp/whatsappModalStore";

export function FloatingContactButton() {
  const [isOpen, setIsOpen] = useState(false);
  const dict = useClientDictionary();
  const footer = dict.footer;
  const openWhatsAppModal = useWhatsAppModalStore((s) => s.openWhatsAppModal);

  return (
    <div className="fixed bottom-6 right-24 z-50 sm:bottom-8 sm:right-28">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute bottom-16 right-0 w-72 overflow-hidden rounded-2xl bg-[#FFF4E5] shadow-xl sm:bottom-20"
          >
            <div className="flex items-center justify-between bg-[#0E4A68] px-4 py-3 text-white">
              <h2 className="text-sm font-bold">{footer.contactTitle}</h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close contact details"
                className="rounded-full p-1 transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white/60"
              >
                <FiX aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-1 p-2">
              <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#0E4A68] transition hover:bg-[#0E4A68]/5">
                <FiPhone aria-hidden="true" className="h-4 w-4 shrink-0" />
                {CONTACT.phone}
              </a>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  openWhatsAppModal();
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-[#0E4A68] transition hover:bg-[#0E4A68]/5 cursor-pointer"
              >
                <FaWhatsapp aria-hidden="true" className="h-4 w-4 shrink-0 text-[#25D366]" />
                {footer.contact.whatsAppChat}
              </button>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#0E4A68] transition hover:bg-[#0E4A68]/5">
                <FiMail aria-hidden="true" className="h-4 w-4 shrink-0" />
                {CONTACT.email}
              </a>
              <div className="flex items-start gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#0E4A68]">
                <FiMapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                {footer.contact.location}
              </div>
            </div>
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
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0E4A68] text-white shadow-lg shadow-[#0E4A68]/30 transition-colors hover:bg-[#083952] focus:outline-none focus:ring-4 focus:ring-[#0E4A68]/35 sm:h-16 sm:w-16"
      >
        <FiPhone aria-hidden="true" className="h-6 w-6 sm:h-7 sm:w-7" />
      </motion.button>
    </div>
  );
}

export default FloatingContactButton;
