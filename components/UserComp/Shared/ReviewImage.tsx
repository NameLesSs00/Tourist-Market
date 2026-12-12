"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageLightbox } from "@/components/UserComp/Shared/ImageLightbox";
import { getBackendImageUrl } from "@/shared/utils/imageUrl";

interface ReviewImageProps {
  imageUrl?: string | null;
  alt: string;
}

export function ReviewImage({ imageUrl, alt }: ReviewImageProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const src = getBackendImageUrl(imageUrl);
  if (!src) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setLightboxOpen(true)}
        aria-label="View review image"
        className="mt-3 block w-full max-w-xs cursor-zoom-in overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4A68]"
      >
        <span className="relative block aspect-[4/3] w-full">
          <Image
            src={src}
            alt={alt}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, 320px"
            className="object-contain"
          />
        </span>
      </button>
      {lightboxOpen && (
        <ImageLightbox
          images={[src]}
          startIndex={0}
          title={alt}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
