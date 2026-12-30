"use client";

import React, { useEffect, useState } from "react";
import { SlidePanel } from "@/components/adminComp/Shared";
import { useNewsAllLanguagesQuery } from "@/features/news/useNewsAdmin";
import { LANGS, LANG_LABELS, type LocalizedText } from "@/models/localization";
import type {
  NewsCreateRequest,
  NewsItem,
  NewsUpdateRequest,
} from "@/models/news";

interface NewsFormPanelProps {
  /** undefined = closed; null = create; NewsItem = edit */
  target: NewsItem | null | undefined;
  defaultDisplayOrder: number;
  isSubmitting: boolean;
  onClose: () => void;
  onCreate: (body: NewsCreateRequest) => void;
  onUpdate: (args: { id: number; body: NewsUpdateRequest }) => void;
}

const EMPTY_LOCALIZED: LocalizedText = { en: "", ru: "", de: "", fr: "" };

export function NewsFormPanel({
  target,
  defaultDisplayOrder,
  isSubmitting,
  onClose,
  onCreate,
  onUpdate,
}: NewsFormPanelProps) {
  const isOpen = target !== undefined;
  const isEdit = Boolean(target);
  const editId = target ? target.id : null;

  const [description, setDescription] = useState<LocalizedText>(EMPTY_LOCALIZED);
  const [displayOrder, setDisplayOrder] = useState<number>(defaultDisplayOrder);

  const detailQuery = useNewsAllLanguagesQuery(editId);

  useEffect(() => {
    if (!isOpen) return;
    if (!target) {
      setDescription(EMPTY_LOCALIZED);
      setDisplayOrder(defaultDisplayOrder);
      return;
    }
    if (detailQuery.data) {
      setDescription(detailQuery.data.description);
      setDisplayOrder(detailQuery.data.displayOrder);
    } else {
      setDescription({ ...EMPTY_LOCALIZED, en: target.description || "" });
      setDisplayOrder(target.displayOrder ?? 1);
    }
  }, [isOpen, target, detailQuery.data, defaultDisplayOrder]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.en.trim()) return;

    if (target) {
      onUpdate({ id: target.id, body: { description } });
    } else {
      onCreate({
        description,
        displayOrder: Math.max(1, Number(displayOrder) || 1),
      });
    }
  };

  return (
    <SlidePanel
      open={isOpen}
      onClose={onClose}
      title={isEdit ? "Edit News Announcement" : "Add News Announcement"}
      subtitle={
        isEdit
          ? "Update the localized ticker text shown under the top navigation bar."
          : "Create a localized announcement to scroll smoothly under the website header."
      }
    >
      {isEdit && detailQuery.isLoading ? (
        <div className="py-12 text-center text-sm text-slate-500">
          Loading translations...
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {!isEdit && (
            <div className="max-w-xs space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700">
                Display Order
              </label>
              <input
                type="number"
                min={1}
                required
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-800 focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
              />
              <p className="text-xs text-slate-500">
                Lower numbers appear first in the scrolling ticker.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LANGS.map((lang) => (
              <div key={lang} className="space-y-1.5">
                <label className="block text-sm font-semibold text-slate-700">
                  {LANG_LABELS[lang]} ({lang.toUpperCase()})
                  {lang === "en" && <span className="text-rose-500 ml-1">*</span>}
                </label>
                <textarea
                  rows={4}
                  required={lang === "en"}
                  value={description[lang]}
                  onChange={(e) =>
                    setDescription((prev) => ({ ...prev, [lang]: e.target.value }))
                  }
                  placeholder={
                    lang === "en"
                      ? "Enter announcement text in English..."
                      : `Enter announcement in ${LANG_LABELS[lang]} (defaults to English if empty)...`
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-800 placeholder:text-slate-400 focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15 resize-y"
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !description.en.trim()}
              className="rounded-xl bg-[#0E4A68] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#083952] transition cursor-pointer disabled:opacity-50"
            >
              {isSubmitting
                ? "Saving..."
                : isEdit
                ? "Save Changes"
                : "Create Announcement"}
            </button>
          </div>
        </form>
      )}
    </SlidePanel>
  );
}

export default NewsFormPanel;
