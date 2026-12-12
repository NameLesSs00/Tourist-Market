"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FiImage, FiRefreshCw, FiX } from "react-icons/fi";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface ReviewImageAttachmentProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
  disabled?: boolean;
  isUploading?: boolean;
  uploadFailed?: boolean;
  onRetryUpload?: () => void;
}

export function ReviewImageAttachment({
  file,
  onFileChange,
  disabled = false,
  isUploading = false,
  uploadFailed = false,
  onRetryUpload,
}: ReviewImageAttachmentProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dict = useClientDictionary();
  const t = dict.reviewImage;
  const [invalidImage, setInvalidImage] = useState(false);
  const [preview, setPreview] = useState<{
    file: File;
    dataUrl: string;
  } | null>(null);

  useEffect(() => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPreview({ file, dataUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
    return () => reader.abort();
  }, [file]);

  const previewUrl = preview?.file === file ? preview.dataUrl : null;

  return (
    <section className="rounded-xl border border-dashed border-[#B8C7D1] bg-[#F8FAFC] p-3.5">
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        disabled={disabled || isUploading}
        aria-label={file ? t.changeImage : t.chooseImage}
        className="flex w-full items-center gap-3 text-left enabled:cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#0E4A68] shadow-sm">
          <FiImage className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-[#083952]">
            {t.label}
          </span>
          <span className="mt-0.5 block text-xs text-[#64748B]">{t.hint}</span>
        </span>
        <span className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0E4A68]">
          {file ? t.changeImage : t.chooseImage}
        </span>
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        disabled={disabled || isUploading}
        onChange={(event) => {
          const selected = event.currentTarget.files?.[0] ?? null;
          if (selected && !selected.type.startsWith("image/")) {
            setInvalidImage(true);
            event.currentTarget.value = "";
            return;
          }
          setInvalidImage(false);
          onFileChange(selected);
          event.currentTarget.value = "";
        }}
      />

      {file && (
        <div className="mt-3 flex items-center gap-3 rounded-lg border border-[#E2E8F0] bg-white p-2.5">
          {previewUrl ? (
            <Image
              src={previewUrl}
              alt=""
              width={56}
              height={56}
              unoptimized
              className="h-14 w-14 rounded-md object-cover"
            />
          ) : (
            <span className="h-14 w-14 animate-pulse rounded-md bg-[#E2E8F0]" />
          )}
          <span className="min-w-0 flex-1 truncate text-xs font-medium text-[#334155]">
            {file.name}
          </span>
          {!disabled && !isUploading && (
            <button
              type="button"
              onClick={() => onFileChange(null)}
              aria-label={t.remove}
              className="rounded-md p-2 text-[#64748B] transition hover:bg-[#F1F5F9] hover:text-[#B91C1C]"
            >
              <FiX className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      {isUploading && (
        <p className="mt-2 text-xs font-medium text-[#0E4A68]">{t.uploading}</p>
      )}
      {invalidImage && (
        <p role="alert" className="mt-2 text-xs font-medium text-red-700">
          {t.invalidImage}
        </p>
      )}
      {uploadFailed && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5">
          <p className="text-xs leading-relaxed text-amber-900">
            {t.uploadFailed}
          </p>
          {onRetryUpload && (
            <button
              type="button"
              onClick={onRetryUpload}
              disabled={isUploading}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0E4A68] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#093247] disabled:opacity-60"
            >
              <FiRefreshCw className="h-3.5 w-3.5" />
              {t.retryUpload}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
