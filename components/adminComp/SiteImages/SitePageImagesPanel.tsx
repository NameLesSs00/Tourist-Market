"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiImage,
  FiRefreshCw,
  FiTrash2,
  FiUploadCloud,
} from "react-icons/fi";
import { toast } from "sonner";
import {
  useDeleteGenericImageMutation,
  useGenericImagesByTypeQuery,
  useReorderGenericImagesMutation,
  useUpdateGenericImageMutation,
  useUploadGenericImageMutation,
} from "@/features/genericImages/useGenericImageAdmin";
import type { GenericImageItem } from "@/models/genericImage";
import type { SitePageTabConfig } from "@/models/siteSetting";
import { getBackendImageUrl } from "@/shared/utils/imageUrl";

interface SitePageImagesPanelProps {
  config: SitePageTabConfig;
}

export function SitePageImagesPanel({ config }: SitePageImagesPanelProps) {
  const uploadInputRef = useRef<HTMLInputElement>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);
  const [replacingItem, setReplacingItem] = useState<GenericImageItem | null>(null);
  const [isUploadingBatch, setIsUploadingBatch] = useState(false);

  const { data: rawImages = [], isLoading, isFetching } = useGenericImagesByTypeQuery(
    config.imageType
  );
  const uploadMutation = useUploadGenericImageMutation();
  const updateMutation = useUpdateGenericImageMutation();
  const deleteMutation = useDeleteGenericImageMutation();
  const reorderMutation = useReorderGenericImagesMutation();

  const images = useMemo(
    () => [...rawImages].sort((a, b) => a.displayOrder - b.displayOrder || a.id - b.id),
    [rawImages]
  );

  const handleUploadFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const selected = config.allowMultipleImages ? Array.from(files) : [files[0]];

    if (!config.allowMultipleImages && images.length > 0) {
      // Single-image mode: replace the existing image in place
      const current = images[0];
      await updateMutation.mutateAsync({
        id: current.id,
        file: selected[0],
        type: config.imageType,
        displayOrder: 0,
      });
      if (uploadInputRef.current) uploadInputRef.current.value = "";
      return;
    }

    setIsUploadingBatch(true);
    try {
      const startOrder =
        images.length > 0 ? Math.max(...images.map((i) => i.displayOrder)) + 1 : 0;
      for (let i = 0; i < selected.length; i++) {
        await uploadMutation.mutateAsync({
          file: selected[i],
          type: config.imageType,
          displayOrder: startOrder + i,
        });
      }
      toast.success(
        selected.length > 1
          ? `${selected.length} slideshow images uploaded.`
          : "Image uploaded successfully."
      );
    } finally {
      setIsUploadingBatch(false);
      if (uploadInputRef.current) uploadInputRef.current.value = "";
    }
  };

  const handleReplaceFile = async (files: FileList | null) => {
    if (!files || files.length === 0 || !replacingItem) return;
    await updateMutation.mutateAsync({
      id: replacingItem.id,
      file: files[0],
      type: config.imageType,
      displayOrder: replacingItem.displayOrder,
    });
    setReplacingItem(null);
    if (replaceInputRef.current) replaceInputRef.current.value = "";
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= images.length) return;
    const reordered = [...images];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);
    reorderMutation.mutate({
      type: config.imageType,
      items: reordered.map((item, idx) => ({ id: item.id, displayOrder: idx })),
    });
  };

  const busy =
    isUploadingBatch ||
    uploadMutation.isPending ||
    updateMutation.isPending ||
    deleteMutation.isPending ||
    reorderMutation.isPending;

  return (
    <div className="rounded-3xl border border-[#0E4A6815] bg-white p-6 shadow-2xs">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#0E4A6810] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-[#083952]">
              {config.label} Hero {config.allowMultipleImages ? "Slideshow" : "Image"}
            </h2>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                config.allowMultipleImages
                  ? "bg-[#D48C281F] text-[#B37015]"
                  : "bg-[#0E4A6814] text-[#0E4A68]"
              }`}
            >
              {config.allowMultipleImages ? "Slideshow (Multiple)" : "Single Image (Max 1)"}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-[#64748B]">{config.shortDesc}</p>
        </div>

        {(config.allowMultipleImages || images.length === 0) && (
          <button
            type="button"
            disabled={busy}
            onClick={() => uploadInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0E4A68] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#093247] disabled:opacity-50 cursor-pointer"
          >
            <FiUploadCloud className="h-4 w-4" />
            <span>
              {isUploadingBatch
                ? "Uploading..."
                : config.allowMultipleImages
                  ? "Add Slide(s)"
                  : "Upload Hero Image"}
            </span>
          </button>
        )}
      </div>

      {/* Hidden inputs */}
      <input
        ref={uploadInputRef}
        type="file"
        accept="image/*"
        multiple={config.allowMultipleImages}
        className="hidden"
        onChange={(e) => handleUploadFiles(e.target.files)}
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleReplaceFile(e.target.files)}
      />

      {isLoading ? (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {Array.from({ length: config.allowMultipleImages ? 2 : 1 }).map((_, idx) => (
            <div key={idx} className="h-48 animate-pulse rounded-2xl bg-slate-100" />
          ))}
        </div>
      ) : images.length === 0 ? (
        <button
          type="button"
          onClick={() => uploadInputRef.current?.click()}
          disabled={busy}
          className="mt-5 flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#0E4A682A] bg-[#F8FAFC] px-6 py-12 text-center transition hover:border-[#0E4A68] hover:bg-[#0E4A6806] cursor-pointer"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0E4A6814] text-[#0E4A68]">
            <FiImage className="h-6 w-6" />
          </div>
          <p className="mt-3 text-sm font-semibold text-[#083952]">
            No hero image uploaded yet
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Click to upload {config.allowMultipleImages ? "one or more slideshow images" : "a single hero image"}.
          </p>
        </button>
      ) : (
        <div
          className={`mt-5 grid gap-4 ${
            config.allowMultipleImages ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
          }`}
        >
          {images.map((img, index) => {
            const src = getBackendImageUrl(img.url) || img.url;
            return (
              <div
                key={img.id}
                className="group overflow-hidden rounded-2xl border border-[#0E4A681A] bg-[#F8FAFC]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-200">
                  <img
                    src={src}
                    alt={`${config.label} image ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                  {config.allowMultipleImages && (
                    <span className="absolute left-3 top-3 rounded-full bg-[#083952]/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                      Slide #{index + 1}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 p-3">
                  <div className="flex items-center gap-1.5">
                    {config.allowMultipleImages && (
                      <>
                        <button
                          type="button"
                          disabled={busy || index === 0}
                          onClick={() => handleMove(index, -1)}
                          title="Move earlier"
                          className="rounded-lg border border-slate-200 bg-white p-1.5 text-[#083952] transition hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                        >
                          <FiArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={busy || index === images.length - 1}
                          onClick={() => handleMove(index, 1)}
                          title="Move later"
                          className="rounded-lg border border-slate-200 bg-white p-1.5 text-[#083952] transition hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                        >
                          <FiArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}
                    <span className="text-[11px] font-medium text-[#64748B]">
                      ID #{img.id}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        setReplacingItem(img);
                        replaceInputRef.current?.click();
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#0E4A6826] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0E4A68] transition hover:bg-[#0E4A68] hover:text-white disabled:opacity-50 cursor-pointer"
                    >
                      <FiRefreshCw className={`h-3 w-3 ${isFetching ? "animate-spin" : ""}`} />
                      <span>Replace</span>
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        deleteMutation.mutate({ id: img.id, type: config.imageType })
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-600 hover:text-white disabled:opacity-50 cursor-pointer"
                    >
                      <FiTrash2 className="h-3 w-3" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default SitePageImagesPanel;
