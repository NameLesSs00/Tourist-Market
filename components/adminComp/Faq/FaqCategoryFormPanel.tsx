"use client";

import React, { useEffect, useState } from "react";
import { SlidePanel } from "@/components/adminComp/Shared";
import { useFaqCategoryAllLanguagesQuery } from "@/features/faq/useWebsiteFaqAdmin";
import { LANGS, LANG_LABELS, type LocalizedText } from "@/models/localization";
import type { FaqCategoryItem, FaqCategoryUpsertRequest } from "@/models/websiteFaq";

interface FaqCategoryFormPanelProps {
  target: FaqCategoryItem | null | undefined;
  isSubmitting: boolean;
  onClose: () => void;
  onCreate: (body: FaqCategoryUpsertRequest) => void;
  onUpdate: (args: { id: number; body: FaqCategoryUpsertRequest }) => void;
}

const EMPTY_LOC: LocalizedText = { en: "", ru: "", de: "", fr: "" };

export function FaqCategoryFormPanel({
  target,
  isSubmitting,
  onClose,
  onCreate,
  onUpdate,
}: FaqCategoryFormPanelProps) {
  const isOpen = target !== undefined;
  const isEdit = Boolean(target);
  const editId = target ? target.id : null;

  const [name, setName] = useState<LocalizedText>(EMPTY_LOC);
  const detailQuery = useFaqCategoryAllLanguagesQuery(editId);

  useEffect(() => {
    if (!isOpen) return;
    if (!target) {
      setName(EMPTY_LOC);
      return;
    }
    if (detailQuery.data) {
      setName(detailQuery.data);
    } else {
      setName({ ...EMPTY_LOC, en: target.name || "" });
    }
  }, [isOpen, target, detailQuery.data]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.en.trim()) return;
    if (target) {
      onUpdate({ id: target.id, body: { name } });
    } else {
      onCreate({ name });
    }
  };

  return (
    <SlidePanel
      open={isOpen}
      onClose={onClose}
      title={isEdit ? "Edit FAQ Category" : "Add FAQ Category"}
      subtitle="Localized category names appear as filter pills on the public FAQ page."
    >
      {isEdit && detailQuery.isLoading ? (
        <div className="py-12 text-center text-sm text-slate-500">
          Loading translations...
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LANGS.map((lang) => (
              <div key={lang} className="space-y-1.5">
                <label className="block text-sm font-semibold text-slate-700">
                  {LANG_LABELS[lang]} ({lang.toUpperCase()})
                  {lang === "en" && <span className="text-rose-500 ml-1">*</span>}
                </label>
                <input
                  type="text"
                  required={lang === "en"}
                  value={name[lang]}
                  onChange={(e) =>
                    setName((prev) => ({ ...prev, [lang]: e.target.value }))
                  }
                  placeholder={`Category name in ${LANG_LABELS[lang]}...`}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-800 focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
                />
              </div>
            ))}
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
              disabled={isSubmitting || !name.en.trim()}
              className="rounded-xl bg-[#0E4A68] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#083952] transition cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? "Saving..." : isEdit ? "Save Changes" : "Create Category"}
            </button>
          </div>
        </form>
      )}
    </SlidePanel>
  );
}

export default FaqCategoryFormPanel;
