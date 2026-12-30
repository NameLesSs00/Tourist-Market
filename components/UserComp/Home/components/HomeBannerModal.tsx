"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { usePublicBanners } from "@/features/banners/usePublicBanners";

const SESSION_DISMISS_KEY = "tm_home_banner_dismissed";

interface BannerSlide {
  key: string;
  bannerId: number;
  name: string;
  description: string;
  durationSec: number;
  imageUrl?: string;
}

interface HomeBannerModalProps {
  locale?: string;
}

export function HomeBannerModal({ locale = "en" }: HomeBannerModalProps) {
  const { banners, isLoading } = usePublicBanners(locale);
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = useMemo<BannerSlide[]>(() => {
    const list: BannerSlide[] = [];
    for (const banner of banners) {
      const durationSec = Math.max(2, Number(banner.duration) || 5);
      if (banner.images && banner.images.length > 0) {
        banner.images.forEach((img) => {
          list.push({
            key: `${banner.id}-${img.id}`,
            bannerId: banner.id,
            name: banner.name?.trim() || "",
            description: banner.description?.trim() || "",
            durationSec,
            imageUrl: img.imageUrl,
          });
        });
      } else if (banner.name?.trim() || banner.description?.trim()) {
        list.push({
          key: `${banner.id}-text`,
          bannerId: banner.id,
          name: banner.name?.trim() || "",
          description: banner.description?.trim() || "",
          durationSec,
        });
      }
    }
    return list;
  }, [banners]);

  // Open once per browser session when active slides are available
  useEffect(() => {
    if (isLoading || slides.length === 0) return;
    try {
      if (window.sessionStorage.getItem(SESSION_DISMISS_KEY) === "1") {
        return;
      }
    } catch {
      // Ignore storage errors
    }
    setCurrentIndex(0);
    setIsOpen(true);
  }, [isLoading, slides.length]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    try {
      window.sessionStorage.setItem(SESSION_DISMISS_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (slides.length > 0 ? (prev + 1) % slides.length : 0));
  }, [slides.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) =>
      slides.length > 0 ? (prev - 1 + slides.length) % slides.length : 0
    );
  }, [slides.length]);

  // Keyboard support: Esc to close, Left/Right arrows to navigate slides
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "ArrowRight" && slides.length > 1) {
        handleNext();
      } else if (e.key === "ArrowLeft" && slides.length > 1) {
        handlePrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose, handleNext, handlePrev, slides.length]);

  // Lock page scroll while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const activeSlide = slides[currentIndex];

  // Auto-advance timer synced to the active banner's duration (pauses on hover)
  useEffect(() => {
    if (!isOpen || isPaused || slides.length <= 1 || !activeSlide) return;
    const timer = window.setTimeout(() => {
      handleNext();
    }, activeSlide.durationSec * 1000);
    return () => window.clearTimeout(timer);
  }, [isOpen, isPaused, slides.length, activeSlide, currentIndex, handleNext]);

  if (!isOpen || !activeSlide) {
    return null;
  }

  const hasText = Boolean(activeSlide.name || activeSlide.description);

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={activeSlide.name || "Announcement Banner"}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        onClick={handleClose}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 backdrop-blur-xs p-4 sm:p-6 font-poppins"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-white/20"
        >
          {/* Top-Right Close Button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close banner"
            className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-xs transition hover:bg-black/80 active:scale-95 cursor-pointer"
          >
            <FiX size={19} />
          </button>

          {/* Slide Image Area */}
          {activeSlide.imageUrl && (
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-[#083952] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeSlide.key}
                  src={activeSlide.imageUrl}
                  alt={activeSlide.name || "Banner"}
                  initial={{ opacity: 0.2, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Slide Counter Badge */}
              {slides.length > 1 && (
                <div className="absolute left-3 top-3 z-20 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                  {currentIndex + 1} / {slides.length}
                </div>
              )}

              {/* Prev / Next Arrows */}
              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous slide"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white transition hover:bg-black/75 cursor-pointer"
                  >
                    <FiChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next slide"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white transition hover:bg-black/75 cursor-pointer"
                  >
                    <FiChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Auto-Advance Progress Bar */}
              {slides.length > 1 && !isPaused && (
                <div className="absolute bottom-0 left-0 right-0 z-20 h-1 bg-white/25">
                  <motion.div
                    key={`${activeSlide.key}-${currentIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: activeSlide.durationSec,
                      ease: "linear",
                    }}
                    className="h-full w-full origin-left bg-[#D48C28]"
                  />
                </div>
              )}
            </div>
          )}

          {/* Text & Navigation Dots Footer */}
          {(hasText || slides.length > 1) && (
            <div className="px-5 py-4 sm:px-6 sm:py-5 bg-white space-y-3">
              {hasText && (
                <div className="space-y-1 text-center sm:text-left">
                  {activeSlide.name && (
                    <h2 className="text-lg sm:text-xl font-bold text-[#083952] leading-snug">
                      {activeSlide.name}
                    </h2>
                  )}
                  {activeSlide.description && (
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed whitespace-pre-line">
                      {activeSlide.description}
                    </p>
                  )}
                </div>
              )}

              {slides.length > 1 && (
                <div className="flex items-center justify-center gap-2 pt-1">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.key}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === currentIndex
                          ? "w-6 bg-[#D48C28]"
                          : "w-2 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default HomeBannerModal;
