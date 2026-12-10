"use client";

import { useState } from "react";
import Image from "next/image";
import {
  DEFAULT_BLOG_FALLBACK_IMAGE,
  getBlogImageUrl,
} from "../utils/blogImage";

interface BlogCoverImageProps {
  imageUrl?: string | null;
  alt: string;
  sizes: string;
  className: string;
  priority?: boolean;
}

export function BlogCoverImage({
  imageUrl,
  alt,
  sizes,
  className,
  priority = false,
}: BlogCoverImageProps) {
  const resolvedImageUrl = getBlogImageUrl(imageUrl);
  const [hasImageError, setHasImageError] = useState(false);
  const showFallback =
    hasImageError || resolvedImageUrl === DEFAULT_BLOG_FALLBACK_IMAGE;

  if (showFallback) {
    return (
      <div
        role="img"
        aria-label="No image"
        className="absolute inset-0 flex items-center justify-center bg-[#EEF2F4] text-[#647E8A]"
      >
        <div className="flex flex-col items-center gap-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="h-12 w-12"
            fill="none"
          >
            <rect
              x="7"
              y="10"
              width="50"
              height="44"
              rx="5"
              stroke="currentColor"
              strokeWidth="3"
            />
            <circle cx="23" cy="24" r="5" fill="currentColor" />
            <path
              d="m12 48 15-15 9 9 7-7 10 13H12Z"
              fill="currentColor"
            />
          </svg>
          <span className="text-sm font-semibold">No image</span>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={resolvedImageUrl}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      onError={() => setHasImageError(true)}
      className={className}
    />
  );
}
