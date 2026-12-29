"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiHelpCircle } from "react-icons/fi";
import { useClientFaqsQuery } from "@/features/faq/useClientFaqs";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import type { FaqEntityType } from "@/models/faq";

interface EntityFaqSectionProps {
  entityType: FaqEntityType;
  entityId?: string;
  locale?: string;
  className?: string;
}

export function EntityFaqSection({
  entityType,
  entityId,
  locale = "en",
  className = "",
}: EntityFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const dict = useClientDictionary();
  const title =
    dict.groupExcursions?.details?.tabs?.faqTitle ||
    `${dict.faq?.titlePrefix || ""} ${dict.faq?.titleAccent || ""}`.trim() ||
    "Frequently Asked Questions";

  const emptyByEntity = dict.faq?.emptyByEntity;
  const emptyText =
    entityType === "SubService"
      ? emptyByEntity?.subService || "No FAQs for this service yet."
      : entityType === "Product"
      ? emptyByEntity?.product || "No FAQs for this product yet."
      : entityType === "Transfer"
      ? emptyByEntity?.transfer || "No FAQs for transfer services yet."
      : emptyByEntity?.website || "No FAQs available yet.";

  const needsEntityId = entityType === "SubService" || entityType === "Product";
  const enabled = !needsEntityId || Boolean(entityId);

  const { items: rawItems, isLoading } = useClientFaqsQuery(
    {
      entityType,
      entityId: needsEntityId ? entityId : undefined,
      isActive: true,
      pageSize: 50,
    },
    locale,
    { enabled }
  );

  // Strict client-side guard so only FAQs belonging to this exact page/entity appear
  const items = useMemo(() => {
    const targetId = String(entityId || "").trim().toLowerCase();
    return rawItems.filter((item) => {
      if (item.entityType && item.entityType !== entityType) {
        return false;
      }
      if (needsEntityId) {
        return String(item.entityId || "").trim().toLowerCase() === targetId;
      }
      return !item.entityId || item.entityId === "null";
    });
  }, [rawItems, entityType, entityId, needsEntityId]);

  if (!enabled || isLoading || items.length === 0) {
    return null;
  }

  return (
    <section
      className={`w-full font-poppins rounded-2xl border border-[#0E4A68]/15 bg-gradient-to-br from-[#FFF8EF] via-[#FFFDF9] to-[#F5F7F8] p-5 sm:p-7 lg:p-8 shadow-xs ${className}`}
    >
      <div className="flex items-center gap-2.5 mb-4 sm:mb-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0E4A68]/10 text-[#0E4A68]">
          <FiHelpCircle className="h-5 w-5" />
        </div>
        <h2 className="font-poppins text-lg sm:text-xl lg:text-2xl font-bold text-[#0E4A68] tracking-tight">
          {title}
        </h2>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#0E4A68]/20 bg-white/80 px-5 py-8 text-center">
          <p className="text-sm font-medium text-[#64748B]">{emptyText}</p>
        </div>
      ) : (
        <div className="space-y-2.5 sm:space-y-3">
          {items.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.id || index}
                className={`rounded-xl border bg-white transition-colors overflow-hidden ${
                  isOpen
                    ? "border-[#0E4A68]/35 shadow-xs"
                    : "border-[#0E4A68]/15 hover:border-[#0E4A68]/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-4 sm:px-5 py-3.5 sm:py-4 text-left cursor-pointer"
                >
                  <span className="font-poppins text-xs sm:text-sm md:text-base font-semibold text-[#0E4A68] break-words">
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200 ${
                      isOpen
                        ? "rotate-45 bg-[#0E4A68] text-white"
                        : "bg-[#FFF8EF] text-[#0E4A68]"
                    }`}
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-5 pb-4 pt-2 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#0E4A68]/10 whitespace-pre-line">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default EntityFaqSection;
