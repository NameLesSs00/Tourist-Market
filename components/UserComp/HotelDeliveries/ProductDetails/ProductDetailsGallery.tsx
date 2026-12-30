"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight, FiCamera } from "react-icons/fi";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { ImageLightbox } from "@/components/UserComp/Shared/ImageLightbox";
import { MobileSwipeImageTrack } from "@/components/UserComp/Shared/MobileSwipeImageTrack";
import { ShareButton } from "@/components/UserComp/Shared/ShareButton";

interface ProductDetailsGalleryProps {
  images?: string[];
  locale?: string;
  /** product name: the same sentence on five different photos describes none of them */
  title?: string;
}

const DEFAULT_IMAGES = [
  "/GroupExcursions/HeroLogo.webp",
];

export function ProductDetailsGallery({
  images = DEFAULT_IMAGES,
  locale = "en",
  title,
}: ProductDetailsGalleryProps) {
  const t = useClientDictionary().hotelDeliveriesPage.gallery;
  const displayImages =
    images && images.length > 0 ? images : DEFAULT_IMAGES;
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? displayImages.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === displayImages.length - 1 ? 0 : prev + 1
    );
  };

  const currentImage =
    failedImages[activeIndex] || !displayImages[activeIndex]
      ? DEFAULT_IMAGES[0]
      : displayImages[activeIndex];

  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full select-none font-poppins">
      {/* ─── Main Large Image Box ─── */}
      <div
        className="relative flex-1 aspect-[4/3.5] sm:aspect-square md:aspect-[540/490] flex items-center justify-center p-6 overflow-hidden transition-all cursor-pointer"
        style={{
          background: "#FFFFF2",
          borderRadius: "9.52px",
          border: "0.95px solid #888888",
        }}
        onClick={() => setLightboxOpen(true)}
      >
        {/* Share Button Overlay */}
        <div
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20"
          onClick={(e) => e.stopPropagation()}
        >
          <ShareButton title={title} />
        </div>

        {/* Mobile (< md): Native Horizontal Scroll-Snap Carousel */}
        <MobileSwipeImageTrack
          images={displayImages}
          activeIndex={activeIndex}
          onIndexChange={setActiveIndex}
          getAlt={(idx) => `${title ? `${title} - ` : ""}${t.imageAlt} ${idx + 1}`}
          getSrc={(img, idx) =>
            failedImages[idx] || !img ? DEFAULT_IMAGES[0] : img
          }
          getImageClassName={() => "object-contain"}
          slideWrapperClassName="flex items-center justify-center p-6"
          slideInnerClassName="relative w-[78%] h-[78%]"
          isUnoptimized={(src) => typeof src === "string" && src.startsWith("http")}
          onImageError={(idx) =>
            setFailedImages((prev) => ({ ...prev, [idx]: true }))
          }
        />

        {/* Left Arrow Button (Desktop only when > 1 image) */}
        {displayImages.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label={t.ariaPrev}
            className="hidden md:flex absolute left-4 z-20 w-8 h-8 items-center justify-center text-[#0E4A68] hover:opacity-90 active:scale-95 transition-all cursor-pointer shadow-sm"
            style={{
              background: "#F3F3F3E5",
              border: "0.39px solid rgba(0, 0, 0, 0.4)",
              borderRadius: "15.65px",
            }}
          >
            <FiChevronLeft size={18} />
          </button>
        )}

        {/* Desktop Product Image */}
        <div className="hidden md:block relative w-[78%] h-[78%] transition-transform duration-300">
          <Image
            src={currentImage}
            alt={`${title ? `${title} - ` : ""}${t.imageAlt} ${activeIndex + 1}`}
            fill
            priority
            sizes="550px"
            className="object-contain"
            unoptimized={typeof currentImage === "string" && currentImage.startsWith("http")}
            onError={() => {
              setFailedImages((prev) => ({ ...prev, [activeIndex]: true }));
            }}
          />
        </div>

        {/* Right Arrow Button (Desktop only when > 1 image) */}
        {displayImages.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label={t.ariaNext}
            className="hidden md:flex absolute right-4 z-20 w-8 h-8 items-center justify-center text-[#0E4A68] hover:opacity-90 active:scale-95 transition-all cursor-pointer shadow-sm"
            style={{
              background: "#F3F3F3E5",
              border: "0.39px solid rgba(0, 0, 0, 0.4)",
              borderRadius: "15.65px",
            }}
          >
            <FiChevronRight size={18} />
          </button>
        )}

        {/* Bottom Counter Badge */}
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1 text-[12px] font-medium"
          style={{
            background: "#000000",
            boxShadow: "0px 2px 10px 3px rgba(255, 255, 255, 0.25)",
            borderRadius: "15px",
            color: "#FFFFFF",
          }}
        >
          <FiCamera size={14} className="text-white" />
          <span>
            {activeIndex + 1}/{displayImages.length}
          </span>
        </div>
      </div>

      {/* ─── Vertical Thumbnails (4 shown) ─── */}
      <div className="flex sm:flex-col gap-3 justify-between sm:w-[120px] md:w-[135px] shrink-0">
        {displayImages.slice(0, 4).map((img, idx) => {
          const isSelected = activeIndex === idx;
          const thumbSrc =
            failedImages[idx] || !img ? DEFAULT_IMAGES[0] : img;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative flex-1 aspect-square sm:aspect-auto sm:h-[115px] flex items-center justify-center p-2 overflow-hidden transition-all cursor-pointer ${
                isSelected ? "ring-2 ring-[#0E4A68] shadow-sm" : "hover:opacity-85"
              }`}
              style={{
                background: "#FFFFF2",
                borderRadius: "10px",
                border: "0.27px solid #888888",
              }}
            >
              <div className="relative w-[75%] h-[75%]">
                <Image
                  src={thumbSrc}
                  alt={`${title ? `${title} - ` : ""}${t.thumbnailAlt.replace("{index}", String(idx + 1))}`}
                  fill
                  sizes="135px"
                  className="object-contain"
                  unoptimized={typeof thumbSrc === "string" && thumbSrc.startsWith("http")}
                  onError={() => {
                    setFailedImages((prev) => ({ ...prev, [idx]: true }));
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {lightboxOpen && (
        <ImageLightbox
          images={displayImages}
          startIndex={activeIndex}
          title={title}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}

export default ProductDetailsGallery;
