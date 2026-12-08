"use client";

import React, { useEffect, useState } from "react";
import { FiSave } from "react-icons/fi";
import {
  parsePageContentSetting,
  useSavePageContentSettingMutation,
  useSiteSettingByKeyQuery,
} from "@/features/siteSettings/useSiteSettingAdmin";
import { LANGS, type LangCode } from "@/models/localization";
import type {
  PageContentSettingValue,
  SitePageTabConfig,
} from "@/models/siteSetting";

interface SitePageSettingsFormProps {
  config: SitePageTabConfig;
}

const LANG_LABELS: Record<LangCode, string> = {
  en: "English",
  fr: "French",
  de: "German",
  ru: "Russian",
};

export function SitePageSettingsForm({ config }: SitePageSettingsFormProps) {
  const [activeLang, setActiveLang] = useState<LangCode>("en");
  const { data: settingItem, isLoading } = useSiteSettingByKeyQuery(config.settingKey);
  const saveMutation = useSavePageContentSettingMutation();

  const [form, setForm] = useState<PageContentSettingValue>(() =>
    parsePageContentSetting(settingItem)
  );

  useEffect(() => {
    setForm(parsePageContentSetting(settingItem));
  }, [settingItem]);

  const updateField = (
    field: "tagline" | "title" | "description",
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: {
        ...(prev[field] || { en: "", fr: "", de: "", ru: "" }),
        [activeLang]: value,
      },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveMutation.mutate({
      existingId: settingItem?.id ?? null,
      key: config.settingKey,
      content: form,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-between rounded-3xl border border-[#0E4A6815] bg-white p-6 shadow-2xs"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0E4A6810] pb-4">
          <div>
            <h2 className="text-base font-semibold text-[#083952]">
              Page Title & Description
            </h2>
            <p className="mt-0.5 text-xs text-[#64748B]">
              Setting key: <code className="text-[#0E4A68]">{config.settingKey}</code>
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-xl bg-[#F1F5F9] p-1">
            {LANGS.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setActiveLang(lang)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold uppercase transition cursor-pointer ${
                  activeLang === lang
                    ? "bg-[#0E4A68] text-white shadow-xs"
                    : "text-[#475569] hover:text-[#083952]"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="mt-5 space-y-4">
            <div className="h-10 animate-pulse rounded-xl bg-slate-100" />
            <div className="h-10 animate-pulse rounded-xl bg-slate-100" />
            <div className="h-28 animate-pulse rounded-xl bg-slate-100" />
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {config.hasTagline && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#083952]">
                  Tagline ({LANG_LABELS[activeLang]})
                </label>
                <input
                  type="text"
                  value={form.tagline?.[activeLang] || ""}
                  onChange={(e) => updateField("tagline", e.target.value)}
                  placeholder={`Enter ${LANG_LABELS[activeLang]} tagline`}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#083952] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
                />
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#083952]">
                Title ({LANG_LABELS[activeLang]})
              </label>
              <input
                type="text"
                value={form.title[activeLang] || ""}
                onChange={(e) => updateField("title", e.target.value)}
                placeholder={`Enter ${LANG_LABELS[activeLang]} title`}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#083952] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#083952]">
                Description ({LANG_LABELS[activeLang]})
              </label>
              <textarea
                rows={4}
                value={form.description[activeLang] || ""}
                onChange={(e) => updateField("description", e.target.value)}
                placeholder={`Enter ${LANG_LABELS[activeLang]} description`}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#083952] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-end border-t border-[#0E4A6810] pt-4">
        <button
          type="submit"
          disabled={isLoading || saveMutation.isPending}
          className="inline-flex items-center gap-2 rounded-xl bg-[#D48C28] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#B9741A] disabled:opacity-50 cursor-pointer"
        >
          <FiSave className="h-4 w-4" />
          <span>{saveMutation.isPending ? "Saving..." : "Save Page Settings"}</span>
        </button>
      </div>
    </form>
  );
}

export default SitePageSettingsForm;
