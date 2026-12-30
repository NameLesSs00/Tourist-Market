"use client";

import React, { useEffect, useRef, useState } from "react";
import { FiTrash2, FiUpload } from "react-icons/fi";
import { SlidePanel } from "@/components/adminComp/Shared";
import {
  useDeleteWebsiteFaqImageMutation,
  useWebsiteFaqAllLanguagesQuery,
} from "@/features/faq/useWebsiteFaqAdmin";
import { LANGS, LANG_LABELS, type LocalizedText } from "@/models/localization";
import type {
  FaqCategoryItem,
  WebsiteFaqItem,
  WebsiteFaqUpsertPayload,
} from "@/models/websiteFaq";

interface WebsiteFaqFormPanelProps {
  target: WebsiteFaqItem | null | undefined;
  categories: FaqCategoryItem[];
  isSubmitting: boolean;
  onClose: () => void;
  onCreate: (payload: WebsiteFaqUpsertPayload) => void;
  onUpdate: (args: { id: number; payload: WebsiteFaqUpsertPayload }) => void;
}

const EMPTY_LOC: LocalizedText = { en: "", ru: "", de: "", fr: "" };

export function WebsiteFaqFormPanel({
  target,
  categories,
  isSubmitting,
  onClose,
  onCreate,
  onUpdate,
}: WebsiteFaqFormPanelProps) {
  const isOpen = target !== undefined;
  const isEdit = Boolean(target);
  const editId = target ? target.id : null;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [question, setQuestion] = useState<LocalizedText>(EMPTY_LOC);
  const [answer, setAnswer] = useState<LocalizedText>(EMPTY_LOC);
  const [faqCategoryId, setFaqCategoryId] = useState<number>(
    categories[0]?.id ?? 0
  );
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [existingImageUrl, setExistingImageUrl] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const detailQuery = useWebsiteFaqAllLanguagesQuery(editId);
  const deleteImageMutation = useDeleteWebsiteFaqImageMutation();

  useEffect(() => {
    if (!isOpen) return;
    setImageFile(null);
    setPreviewUrl(null);
    if (!target) {
      setQuestion(EMPTY_LOC);
      setAnswer(EMPTY_LOC);
      setFaqCategoryId(categories[0]?.id ?? 0);
      setExistingImageUrl(null);
      return;
    }
    if (detailQuery.data) {
      setQuestion(detailQuery.data.question);
      setAnswer(detailQuery.data.answer);
      setFaqCategoryId(detailQuery.data.faqCategoryId || categories[0]?.id || 0);
      setExistingImageUrl(detailQuery.data.imageUrl);
    } else {
      setQuestion({ ...EMPTY_LOC, en: target.question || "" });
      setAnswer({ ...EMPTY_LOC, en: target.answer || "" });
      setFaqCategoryId(target.faqCategoryId || categories[0]?.id || 0);
      setExistingImageUrl(target.imageUrl || null);
    }
  }, [isOpen, target, detailQuery.data, categories]);

  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(imageFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [imageFile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.en.trim() || !answer.en.trim() || !faqCategoryId) return;

    const payload: WebsiteFaqUpsertPayload = {
      question,
      answer,
      faqCategoryId,
      imageFile,
    };

    if (target) {
      onUpdate({ id: target.id, payload });
    } else {
      onCreate(payload);
    }
  };

  const displayPreview = previewUrl || existingImageUrl;

  return (
    <SlidePanel
      open={isOpen}
      onClose={onClose}
      title={isEdit ? "Edit Website FAQ" : "Add Website FAQ"}
      subtitle="Add localized questions, answers, category assignment, and an optional helper image."
    >
      {isEdit && detailQuery.isLoading ? (
        <div className="py-12 text-center text-sm text-slate-500">
          Loading translations...
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Category & Image Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700">
                FAQ Category <span className="text-rose-500">*</span>
              </label>
              <select
                required
                value={faqCategoryId}
                onChange={(e) => setFaqCategoryId(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-800 focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15 cursor-pointer"
              >
                <option value={0} disabled>
                  Select a category
                </option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700">
                Optional Image
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                className="hidden"
              />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0E4A68] hover:bg-slate-50 transition cursor-pointer"
                >
                  <FiUpload size={15} />
                  <span>{displayPreview ? "Replace Image" : "Upload Image"}</span>
                </button>
                {isEdit && existingImageUrl && !previewUrl && (
                  <button
                    type="button"
                    disabled={deleteImageMutation.isPending}
                    onClick={() =>
                      target &&
                      deleteImageMutation.mutate(target.id, {
                        onSuccess: () => setExistingImageUrl(null),
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 transition cursor-pointer disabled:opacity-50"
                  >
                    <FiTrash2 size={14} />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {displayPreview && (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 max-w-md">
              <img
                src={displayPreview}
                alt="FAQ Preview"
                className="w-full aspect-[16/9] object-cover"
              />
            </div>
          )}

          {/* Localized Questions */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#0E4A68]">Question</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LANGS.map((lang) => (
                <div key={`q-${lang}`} className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    {LANG_LABELS[lang]} ({lang.toUpperCase()})
                    {lang === "en" && <span className="text-rose-500 ml-1">*</span>}
                  </label>
                  <input
                    type="text"
                    required={lang === "en"}
                    value={question[lang]}
                    onChange={(e) =>
                      setQuestion((prev) => ({ ...prev, [lang]: e.target.value }))
                    }
                    placeholder={`Question in ${LANG_LABELS[lang]}...`}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-800 focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Localized Answers */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#0E4A68]">Answer</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LANGS.map((lang) => (
                <div key={`a-${lang}`} className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    {LANG_LABELS[lang]} ({lang.toUpperCase()})
                    {lang === "en" && <span className="text-rose-500 ml-1">*</span>}
                  </label>
                  <textarea
                    rows={4}
                    required={lang === "en"}
                    value={answer[lang]}
                    onChange={(e) =>
                      setAnswer((prev) => ({ ...prev, [lang]: e.target.value }))
                    }
                    placeholder={`Answer in ${LANG_LABELS[lang]}...`}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-800 focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15 resize-y"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={
                isSubmitting ||
                !question.en.trim() ||
                !answer.en.trim() ||
                !faqCategoryId
              }
              className="rounded-xl bg-[#0E4A68] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#083952] transition cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? "Saving..." : isEdit ? "Save Changes" : "Create FAQ"}
            </button>
          </div>
        </form>
      )}
    </SlidePanel>
  );
}

export default WebsiteFaqFormPanel;
