"use client";

import { ReviewImage } from "@/components/UserComp/Shared/ReviewImage";

interface ReviewImagePreviewProps {
  imageUrl?: string | null;
}

export function ReviewImagePreview({ imageUrl }: ReviewImagePreviewProps) {
  if (!imageUrl) return null;

  return (
    <div className="min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-4">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
        Customer Image
      </p>
      <ReviewImage imageUrl={imageUrl} alt="Image attached to customer review" />
    </div>
  );
}
