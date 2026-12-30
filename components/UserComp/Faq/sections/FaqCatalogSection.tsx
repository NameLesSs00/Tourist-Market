"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiChevronDown,
  FiHelpCircle,
  FiMaximize2,
  FiSearch,
  FiThumbsUp,
  FiX,
} from "react-icons/fi";
import {
  readVotedFaqIds,
  useMarkWebsiteFaqHelpfulMutation,
  usePublicFaqCategories,
  usePublicWebsiteFaqs,
} from "@/features/faq/useWebsiteFaqs";
import { NeedHelpCard } from "@/components/UserComp/Shared/NeedHelpCard";
import type { WebsiteFaqItem } from "@/models/websiteFaq";

const UI_COPY: Record<
  string,
  {
    allCategories: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptyDesc: string;
    helpfulQuestion: string;
    helpfulDone: string;
    zoomHint: string;
  }
> = {
  en: {
    allCategories: "All Categories",
    searchPlaceholder: "Search questions, answers, or topics...",
    emptyTitle: "No matching questions found",
    emptyDesc: "Try selecting another category or clearing your search.",
    helpfulQuestion: "Helpful",
    helpfulDone: "Marked helpful",
    zoomHint: "Click to enlarge",
  },
  fr: {
    allCategories: "Toutes les catégories",
    searchPlaceholder: "Rechercher une question, réponse ou sujet...",
    emptyTitle: "Aucune question trouvée",
    emptyDesc: "Essayez une autre catégorie ou effacez votre recherche.",
    helpfulQuestion: "Utile",
    helpfulDone: "Marqué utile",
    zoomHint: "Cliquer pour agrandir",
  },
  de: {
    allCategories: "Alle Kategorien",
    searchPlaceholder: "Fragen, Antworten oder Themen suchen...",
    emptyTitle: "Keine passenden Fragen gefunden",
    emptyDesc: "Wählen Sie eine andere Kategorie oder ändern Sie die Suche.",
    helpfulQuestion: "Hilfreich",
    helpfulDone: "Als hilfreich markiert",
    zoomHint: "Zum Vergrößern klicken",
  },
  ru: {
    allCategories: "Все категории",
    searchPlaceholder: "Поиск по вопросам, ответам или темам...",
    emptyTitle: "Вопросы не найдены",
    emptyDesc: "Выберите другую категорию или измените поисковый запрос.",
    helpfulQuestion: "Полезно",
    helpfulDone: "Отмечено полезным",
    zoomHint: "Нажмите, чтобы увеличить",
  },
};

interface FaqCatalogSectionProps {
  locale?: string;
  showSearch?: boolean;
}

export function FaqCatalogSection({
  locale = "en",
  showSearch = true,
}: FaqCatalogSectionProps) {
  const langKey = (locale || "en").toLowerCase().split("-")[0];
  const copy = UI_COPY[langKey] || UI_COPY.en;

  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState<number | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{
    url: string;
    title: string;
  } | null>(null);
  const [votedIds, setVotedIds] = useState<number[]>([]);

  useEffect(() => {
    setVotedIds(readVotedFaqIds());
  }, []);

  const { categories } = usePublicFaqCategories(locale);
  const { items, isLoading, isError, refetch } = usePublicWebsiteFaqs(
    { pageSize: 100 },
    locale
  );
  const helpfulMutation = useMarkWebsiteFaqHelpfulMutation();

  // Filter by selected category + search query
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategoryId !== null && item.faqCategoryId !== selectedCategoryId) {
        return false;
      }
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        (item.faqCategoryName || "").toLowerCase().includes(q)
      );
    });
  }, [items, selectedCategoryId, searchQuery]);

  // Auto-open first FAQ when list loads or filter changes
  useEffect(() => {
    if (filteredItems.length > 0) {
      setOpenId((prev) =>
        filteredItems.some((i) => i.id === prev) ? prev : filteredItems[0].id
      );
    } else {
      setOpenId(null);
    }
  }, [filteredItems]);

  // Esc key closes lightbox
  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxImage]);

  // Count FAQs per category for pill badges
  const categoryCounts = useMemo(() => {
    const map = new Map<number, number>();
    for (const item of items) {
      map.set(item.faqCategoryId, (map.get(item.faqCategoryId) || 0) + 1);
    }
    return map;
  }, [items]);

  const handleHelpfulClick = (faq: WebsiteFaqItem) => {
    if (votedIds.includes(faq.id) || helpfulMutation.isPending) return;
    setVotedIds((prev) => [...prev, faq.id]);
    helpfulMutation.mutate(faq.id);
  };

  return (
    <section className="relative w-full bg-[#FFF8ED] font-poppins py-10 sm:py-14">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Search & Category Filter Controls (hidden if entire catalog is empty) */}
        {(isLoading || items.length > 0) && (
        <div className="rounded-2xl border border-[#0E4A68]/15 bg-white p-4 sm:p-5 shadow-xs space-y-3.5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {showSearch && (
              <div className="relative flex-1 min-w-0">
                <FiSearch
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={copy.searchPlaceholder}
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-11 pr-10 text-sm text-[#083952] placeholder:text-slate-400 focus:border-[#0E4A68] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15 transition"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <FiX size={16} />
                  </button>
                )}
              </div>
            )}

            {/* Always-clean Category Select Dropdown (mobile & desktop) */}
            {categories.length > 0 && (
              <div className="relative w-full sm:w-64 md:w-72 shrink-0">
                <select
                  aria-label={copy.allCategories}
                  value={selectedCategoryId ?? ""}
                  onChange={(e) =>
                    setSelectedCategoryId(
                      e.target.value ? Number(e.target.value) : null
                    )
                  }
                  className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 pl-4 pr-10 text-sm font-semibold text-[#083952] focus:border-[#0E4A68] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15 transition cursor-pointer"
                >
                  <option value="">
                    {copy.allCategories} ({items.length})
                  </option>
                  {categories.map((cat) => {
                    const count = categoryCounts.get(cat.id) || 0;
                    return (
                      <option key={cat.id} value={cat.id}>
                        {cat.name} ({count})
                      </option>
                    );
                  })}
                </select>
                <FiChevronDown
                  size={17}
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                />
              </div>
            )}
          </div>

          {/* Desktop Quick Pills: single non-wrapping scrollable row (never becomes a wall) */}
          {categories.length > 0 && (
            <div className="hidden sm:flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 flex-nowrap">
              <button
                type="button"
                onClick={() => setSelectedCategoryId(null)}
                className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  selectedCategoryId === null
                    ? "bg-[#0E4A68] text-white shadow-2xs"
                    : "bg-slate-100 text-[#083952] hover:bg-slate-200"
                }`}
              >
                <span>{copy.allCategories}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    selectedCategoryId === null
                      ? "bg-white/20 text-white"
                      : "bg-white text-[#0E4A68]"
                  }`}
                >
                  {items.length}
                </span>
              </button>

              {categories.map((cat) => {
                const count = categoryCounts.get(cat.id) || 0;
                const active = selectedCategoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategoryId(cat.id)}
                    className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? "bg-[#D48C28] text-white shadow-2xs"
                        : "bg-slate-100 text-[#083952] hover:bg-slate-200"
                    }`}
                  >
                    <span>{cat.name}</span>
                    {count > 0 && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          active
                            ? "bg-white/25 text-white"
                            : "bg-white text-[#0E4A68]"
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-18 rounded-2xl border border-slate-200 bg-white animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Error State */}
        {!isLoading && isError && (
          <div className="rounded-2xl border border-rose-200 bg-white p-8 text-center space-y-3">
            <p className="text-sm font-semibold text-rose-700">
              Unable to load FAQs right now.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-xl bg-[#0E4A68] px-5 py-2 text-xs font-semibold text-white hover:bg-[#083952] cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && filteredItems.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#0E4A68]/25 bg-white p-10 text-center space-y-2">
            <FiHelpCircle className="mx-auto h-9 w-9 text-[#D48C28]" />
            <h3 className="text-base font-bold text-[#083952]">
              {copy.emptyTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">{copy.emptyDesc}</p>
          </div>
        )}

        {/* Clean Expandable FAQ Accordion Cards */}
        {!isLoading && !isError && filteredItems.length > 0 && (
          <div className="space-y-3.5">
            {filteredItems.map((faq) => {
              const isOpen = openId === faq.id;
              const isVoted = votedIds.includes(faq.id);

              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border bg-white transition-all overflow-hidden ${
                    isOpen
                      ? "border-[#0E4A68]/35 shadow-sm"
                      : "border-[#0E4A68]/15 hover:border-[#0E4A68]/30"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
                  >
                    <div className="min-w-0 space-y-1.5">
                      {faq.faqCategoryName && (
                        <span className="inline-flex items-center rounded-full bg-[#FFF4E0] px-2.5 py-0.5 text-[11px] font-bold text-[#B9741A]">
                          {faq.faqCategoryName}
                        </span>
                      )}
                      <h3 className="text-sm sm:text-base md:text-[17px] font-bold text-[#083952] leading-snug break-words">
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`shrink-0 flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 ${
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
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 5v14M5 12h14"
                        />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-slate-100 px-5 sm:px-6 pb-5 pt-4 space-y-4">
                          <div
                            className={`grid grid-cols-1 gap-5 ${
                              faq.imageUrl ? "md:grid-cols-12 items-start" : ""
                            }`}
                          >
                            <div
                              className={
                                faq.imageUrl ? "md:col-span-7 space-y-3" : "space-y-3"
                              }
                            >
                              <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed whitespace-pre-line break-words">
                                {faq.answer}
                              </p>
                            </div>

                            {faq.imageUrl && (
                              <div className="md:col-span-5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setLightboxImage({
                                      url: faq.imageUrl!,
                                      title: faq.question,
                                    })
                                  }
                                  className="group relative block w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 cursor-zoom-in"
                                >
                                  <img
                                    src={faq.imageUrl}
                                    alt={faq.question}
                                    className="w-full aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                  />
                                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-lg bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                                    <FiMaximize2 size={12} />
                                    <span>{copy.zoomHint}</span>
                                  </span>
                                </button>
                              </div>
                            )}
                          </div>

                          {/* Helpful Button */}
                          <div className="flex items-center justify-end pt-2 border-t border-slate-100">
                            <button
                              type="button"
                              disabled={isVoted || helpfulMutation.isPending}
                              onClick={() => handleHelpfulClick(faq)}
                              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                                isVoted
                                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default"
                                  : "bg-slate-100 text-[#0E4A68] hover:bg-[#0E4A68]/10 cursor-pointer"
                              }`}
                            >
                              <FiThumbsUp size={13} />
                              <span>
                                {isVoted ? copy.helpfulDone : copy.helpfulQuestion}
                              </span>
                              <span className="rounded-full bg-white px-1.5 py-0.5 text-[11px] font-bold text-[#0E4A68]">
                                {faq.helpfulCount}
                              </span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}

        {/* Need Help Inline Bar */}
        <div className="pt-4">
          <NeedHelpCard locale={locale} layout="inline" />
        </div>
      </div>

      {/* Fullscreen Image Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxImage.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full overflow-hidden rounded-2xl bg-[#083952] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close image preview"
                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black/85 transition cursor-pointer"
              >
                <FiX size={19} />
              </button>
              <img
                src={lightboxImage.url}
                alt={lightboxImage.title}
                className="max-h-[80vh] w-full object-contain bg-black"
              />
              <div className="px-5 py-3 text-xs sm:text-sm font-semibold text-white/95">
                {lightboxImage.title}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default FaqCatalogSection;
