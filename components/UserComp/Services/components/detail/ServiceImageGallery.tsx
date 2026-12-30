"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FiCamera } from "react-icons/fi";
import { SERVICE_FALLBACK_IMAGE } from "@/features/siteServiceItems/usePublicServiceItems";
import { ImageLightbox } from "@/components/UserComp/Shared/ImageLightbox";
import { MobileSwipeImageTrack } from "@/components/UserComp/Shared/MobileSwipeImageTrack";
import { ShareButton } from "@/components/UserComp/Shared/ShareButton";

interface ServiceImageGalleryProps {
  mainImage: string;
  galleryImages?: string[];
  title: string;
}

export function ServiceImageGallery({
  mainImage,
  galleryImages,
  title,
}: ServiceImageGalleryProps) {
  const images =
    galleryImages && galleryImages.length > 0
      ? Array.from(new Set([mainImage, ...galleryImages].filter(Boolean)))
      : [mainImage].filter(Boolean);

  const displayImages = images.length > 0 ? images : [SERVICE_FALLBACK_IMAGE];
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [failedIndices, setFailedIndices] = useState<Record<number, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeSrc = failedIndices[activeIndex]
    ? SERVICE_FALLBACK_IMAGE
    : displayImages[activeIndex] || SERVICE_FALLBACK_IMAGE;

  const isFallback = activeSrc === SERVICE_FALLBACK_IMAGE;

  return (
    <div className="flex flex-col gap-3">
      {/* Active Featured Image */}
      <div
        className="relative w-full aspect-[16/9] sm:aspect-[960/480] bg-slate-100 overflow-hidden rounded-t-lg flex items-center justify-center cursor-pointer"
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
          getAlt={(idx) => `${title} - Photo ${idx + 1}`}
          getSrc={(img, idx) =>
            failedIndices[idx] ? SERVICE_FALLBACK_IMAGE : img || SERVICE_FALLBACK_IMAGE
          }
          getImageClassName={(src) =>
            src === SERVICE_FALLBACK_IMAGE
              ? "object-contain p-8 sm:p-12 opacity-60"
              : "object-cover object-center"
          }
          onImageError={(idx) =>
            setFailedIndices((prev) => ({ ...prev, [idx]: true }))
          }
        />

        {/* Desktop (md+): Active Featured Image */}
        <div className="hidden md:block absolute inset-0">
          <Image
            src={activeSrc}
            alt={`${title} - Photo ${activeIndex + 1}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 960px"
            onError={() => {
              setFailedIndices((prev) => ({ ...prev, [activeIndex]: true }));
            }}
            className={`transition-all duration-300 ${
              isFallback ? "object-contain p-8 sm:p-12 opacity-60" : "object-cover object-center"
            }`}
          />
        </div>

        {/* Mobile Counter Pill when multiple images */}
        {displayImages.length > 1 && (
          <div
            className="md:hidden absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 text-white text-xs font-medium backdrop-blur-sm shadow pointer-events-none"
          >
            <FiCamera size={13} className="text-white" />
            <span>
              {activeIndex + 1}/{displayImages.length}
            </span>
          </div>
        )}
      </div>

      {/* Thumbnails Row if multiple images */}
      {!isFallback && displayImages.length > 1 && (
        <div className="px-4 sm:px-8 flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
          {displayImages.map((img, idx) => {
            const isActive = idx === activeIndex;
            const thumbSrc = failedIndices[idx] ? SERVICE_FALLBACK_IMAGE : img;
            return (
              <button
                type="button"
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`relative w-16 h-12 sm:w-20 sm:h-14 rounded-md overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                  isActive
                    ? "border-[#0E4A68] scale-105 shadow-sm"
                    : "border-gray-200 opacity-70 hover:opacity-100"
                }`}
                aria-label={`View photo ${idx + 1}`}
              >
                <Image
                  src={thumbSrc}
                  alt={`${title} thumbnail ${idx + 1}`}
                  fill
                  sizes="80px"
                  onError={() => {
                    setFailedIndices((prev) => ({ ...prev, [idx]: true }));
                  }}
                  className="object-cover object-center"
                />
              </button>
            );
          })}
        </div>
      )}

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

export default ServiceImageGallery;

