"use client";

import React, { useRef } from "react";
import { FiArrowDown, FiArrowUp, FiImage, FiTrash2, FiUpload } from "react-icons/fi";
import { SlidePanel } from "@/components/adminComp/Shared";
import {
  useAdminBannerDetailQuery,
  useDeleteBannerImageMutation,
  useReorderBannerImageMutation,
  useUploadBannerImagesMutation,
} from "@/features/banners/useBannersAdmin";
import type { BannerImageItem, BannerItem } from "@/models/banner";

interface BannerImagesPanelProps {
  banner: BannerItem | null;
  onClose: () => void;
}

export function BannerImagesPanel({ banner, onClose }: BannerImagesPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const detailQuery = useAdminBannerDetailQuery(banner ? banner.id : null);
  const uploadMutation = useUploadBannerImagesMutation();
  const deleteMutation = useDeleteBannerImageMutation();
  const reorderMutation = useReorderBannerImageMutation();

  const images: BannerImageItem[] = detailQuery.data?.images ?? banner?.images ?? [];
  const isBusy =
    uploadMutation.isPending ||
    deleteMutation.isPending ||
    reorderMutation.isPending;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!banner || !fileList || fileList.length === 0) return;
    const files = Array.from(fileList);
    uploadMutation.mutate({ id: banner.id, files });
    e.target.value = "";
  };

  const handleMove = (img: BannerImageItem, direction: "up" | "down") => {
    if (!banner) return;
    const nextOrder =
      direction === "up"
        ? Math.max(1, (img.displayOrder || 1) - 1)
        : (img.displayOrder || 1) + 1;
    if (nextOrder === img.displayOrder) return;
    reorderMutation.mutate({
      bannerId: banner.id,
      imageId: img.id,
      newDisplayOrder: nextOrder,
    });
  };

  return (
    <SlidePanel
      open={Boolean(banner)}
      onClose={onClose}
      title={banner ? `Banner Images: ${banner.name}` : "Banner Images"}
      subtitle="Upload one or more photos (max 10 MB each, auto-converted to WebP), reorder slides, or remove old images."
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-[#0E4A68]/30 bg-[#0E4A68]/5 p-4">
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-[#0E4A68]">
              Upload Banner Images
            </p>
            <p className="text-xs text-slate-500">
              Recommended landscape 16:9 ratio. Multiple files supported.
            </p>
          </div>
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={isBusy}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0E4A68] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#083952] transition cursor-pointer disabled:opacity-50"
            >
              <FiUpload size={15} />
              <span>
                {uploadMutation.isPending ? "Uploading..." : "Select Images"}
              </span>
            </button>
          </div>
        </div>

        {detailQuery.isLoading ? (
          <div className="py-10 text-center text-sm text-slate-500">
            Loading banner images...
          </div>
        ) : images.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 py-12 text-center">
            <FiImage className="h-9 w-9 text-slate-300 mb-2" />
            <p className="text-sm font-semibold text-slate-600">
              No images uploaded yet
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              Upload at least one image for a visual popup slide.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {images.map((img, idx) => (
              <div
                key={img.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs"
              >
                <div className="relative aspect-[16/9] bg-slate-100">
                  <img
                    src={img.imageUrl}
                    alt={`Slide ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-2 top-2 rounded-md bg-black/65 px-2 py-0.5 text-[11px] font-bold text-white">
                    #{img.displayOrder}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 px-3 py-2.5 bg-slate-50/70">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      title="Move Up"
                      disabled={isBusy || idx === 0}
                      onClick={() => handleMove(img, "up")}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                    >
                      <FiArrowUp size={13} />
                    </button>
                    <button
                      type="button"
                      title="Move Down"
                      disabled={isBusy || idx === images.length - 1}
                      onClick={() => handleMove(img, "down")}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                    >
                      <FiArrowDown size={13} />
                    </button>
                  </div>

                  <button
                    type="button"
                    title="Delete Image"
                    disabled={isBusy}
                    onClick={() =>
                      banner &&
                      deleteMutation.mutate({
                        bannerId: banner.id,
                        imageId: img.id,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-40 cursor-pointer"
                  >
                    <FiTrash2 size={13} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </SlidePanel>
  );
}

export default BannerImagesPanel;
