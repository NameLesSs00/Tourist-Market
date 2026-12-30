"use client";

import React, { useEffect, useState } from "react";
import { SlidePanel } from "@/components/adminComp/Shared";
import { useBannerAllLanguagesQuery } from "@/features/banners/useBannersAdmin";
import { LANGS, LANG_LABELS, type LocalizedText } from "@/models/localization";
import type {
  BannerCreateRequest,
  BannerItem,
  BannerUpdateRequest,
} from "@/models/banner";

interface BannerFormPanelProps {
  /** undefined = closed; null = create; BannerItem = edit */
  target: BannerItem | null | undefined;
  defaultDisplayOrder: number;
  isSubmitting: boolean;
  onClose: () => void;
  onCreate: (body: BannerCreateRequest) => void;
  onUpdate: (args: { id: number; body: BannerUpdateRequest }) => void;
}

const EMPTY_LOCALIZED: LocalizedText = { en: "", ru: "", de: "", fr: "" };

export function BannerFormPanel({
  target,
  defaultDisplayOrder,
  isSubmitting,
  onClose,
  onCreate,
  onUpdate,
}: BannerFormPanelProps) {
  const isOpen = target !== undefined;
  const isEdit = Boolean(target);
  const editId = target ? target.id : null;

  const [name, setName] = useState<LocalizedText>(EMPTY_LOCALIZED);
  const [description, setDescription] = useState<LocalizedText>(EMPTY_LOCALIZED);
  const [duration, setDuration] = useState<number>(5);
  const [displayOrder, setDisplayOrder] = useState<number>(defaultDisplayOrder);

  const detailQuery = useBannerAllLanguagesQuery(editId);

  useEffect(() => {
    if (!isOpen) return;
    if (!target) {
      setName(EMPTY_LOCALIZED);
      setDescription(EMPTY_LOCALIZED);
      setDuration(5);
      setDisplayOrder(defaultDisplayOrder);
      return;
    }
    if (detailQuery.data) {
      setName(detailQuery.data.name);
      setDescription(detailQuery.data.description);
      setDuration(detailQuery.data.duration);
      setDisplayOrder(detailQuery.data.displayOrder);
    } else {
      setName({ ...EMPTY_LOCALIZED, en: target.name || "" });
      setDescription({ ...EMPTY_LOCALIZED, en: target.description || "" });
      setDuration(target.duration ?? 5);
      setDisplayOrder(target.displayOrder ?? 1);
    }
  }, [isOpen, target, detailQuery.data, defaultDisplayOrder]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.en.trim()) return;

    const safeDuration = Math.max(1, Number(duration) || 5);
    if (target) {
      onUpdate({
        id: target.id,
        body: { name, description, duration: safeDuration },
      });
    } else {
      onCreate({
        name,
        description,
        duration: safeDuration,
        displayOrder: Math.max(1, Number(displayOrder) || 1),
      });
    }
  };

  return (
    <SlidePanel
      open={isOpen}
      onClose={onClose}
      title={isEdit ? "Edit Popup Banner" : "Add Popup Banner"}
      subtitle={
        isEdit
          ? "Update localized title, description, and slide duration. Manage photos via the Images button."
          : "Create a homepage popup banner. After creating, upload one or more images from the Images drawer."
      }
    >
      {isEdit && detailQuery.isLoading ? (
        <div className="py-12 text-center text-sm text-slate-500">
          Loading translations...
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700">
                Duration (5 / 10 / 15 / 20 / 25)
              </label>
              <select
                required
                value={[5, 10, 15, 20, 25].includes(duration) ? duration : 5}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-800 focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15 cursor-pointer"
              >
                {[5, 10, 15, 20, 25].map((val) => (
                  <option key={val} value={val}>
                    {val}
                  </option>
                ))}
              </select>
            </div>

            {!isEdit && (
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-slate-700">
                  Display Order
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={displayOrder}
                  onChange={(e) =>
                    setDisplayOrder(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-800 focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
                />
              </div>
            )}
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#0E4A68]">Banner Title</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LANGS.map((lang) => (
                <div key={`name-${lang}`} className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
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
                    placeholder={`Title in ${LANG_LABELS[lang]}...`}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-800 focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#0E4A68]">Banner Description</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LANGS.map((lang) => (
                <div key={`desc-${lang}`} className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    {LANG_LABELS[lang]} ({lang.toUpperCase()})
                  </label>
                  <textarea
                    rows={3}
                    value={description[lang]}
                    onChange={(e) =>
                      setDescription((prev) => ({
                        ...prev,
                        [lang]: e.target.value,
                      }))
                    }
                    placeholder={`Description in ${LANG_LABELS[lang]}...`}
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
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !name.en.trim()}
              className="rounded-xl bg-[#0E4A68] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#083952] transition cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? "Saving..." : isEdit ? "Save Changes" : "Create Banner"}
            </button>
          </div>
        </form>
      )}
    </SlidePanel>
  );
}

export default BannerFormPanel;
