"use client";

import { useState, type FormEvent } from "react";
import { FiSave, FiSettings } from "react-icons/fi";
import {
  useDeleteDummySiteSettingMutation,
  useSaveSiteContactSettingsMutation,
  useSiteContactSettingsQuery,
} from "@/features/siteSettings/useSiteSettingAdmin";
import {
  SITE_CONTACT_SETTING_DEFAULTS,
  SITE_CONTACT_SETTING_FIELDS,
  type SiteContactSettingKey,
} from "@/features/siteSettings/siteContactSettings";
import type { SiteSettingItem } from "@/models/siteSetting";

function initialValues(
  settings: SiteSettingItem[]
): Record<SiteContactSettingKey, string> {
  const byKey = new Map(
    settings.map((item) => [item.key, item.value] as const)
  );
  const values = { ...SITE_CONTACT_SETTING_DEFAULTS };

  for (const { key } of SITE_CONTACT_SETTING_FIELDS) {
    const savedValue = byKey.get(key);
    if (savedValue !== undefined) {
      values[key] = savedValue.trim() === "#" ? "" : savedValue;
    }
  }

  return values;
}

export function SiteContactSettingsAdminComp() {
  const settingsQuery = useSiteContactSettingsQuery();
  const saveMutation = useSaveSiteContactSettingsMutation();
  const deleteDummyMutation = useDeleteDummySiteSettingMutation();
  const [editedValues, setEditedValues] =
    useState<Record<SiteContactSettingKey, string> | null>(null);

  const existingSettings = settingsQuery.data ?? [];
  const values =
    editedValues ??
    (settingsQuery.data
      ? initialValues(settingsQuery.data)
      : SITE_CONTACT_SETTING_DEFAULTS);
  const existingKeys = new Set(existingSettings.map((setting) => setting.key));
  const missingKeys = SITE_CONTACT_SETTING_FIELDS.filter(
    ({ key }) => !existingKeys.has(key)
  ).map(({ key }) => key);
  const placeholderSetting = existingSettings.find(
    (setting) => setting.key === "string" && setting.value === "string"
  );

  const updateValue = (key: SiteContactSettingKey, value: string) => {
    setEditedValues((current) => ({ ...(current ?? values), [key]: value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!settingsQuery.data || missingKeys.length > 0) return;
    saveMutation.mutate({
      values,
      existingSettings: settingsQuery.data,
    });
  };

  if (settingsQuery.isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-24 animate-pulse rounded-2xl bg-slate-100" />
        <div className="h-64 animate-pulse rounded-2xl bg-slate-100" />
      </div>
    );
  }

  if (settingsQuery.isError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">
        Failed to load site settings:{" "}
        {settingsQuery.error instanceof Error
          ? settingsQuery.error.message
          : "Unknown error"}
      </div>
    );
  }

  const identityFields = SITE_CONTACT_SETTING_FIELDS.filter(
    (field) => field.group === "identity"
  );
  const contactFields = SITE_CONTACT_SETTING_FIELDS.filter(
    (field) => field.group === "contact"
  );
  const socialFields = SITE_CONTACT_SETTING_FIELDS.filter(
    (field) => field.group === "social"
  );

  return (
    <div className="space-y-6">
      <header className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0E4A6814] text-[#0E4A68]">
          <FiSettings className="h-5 w-5" />
        </span>
        <div>
          <h1 className="text-2xl font-bold text-[#083952]">Site Settings</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Edit the existing site settings used across the website. New
            settings cannot be added here.
          </p>
        </div>
      </header>

      <form onSubmit={submit} className="space-y-6">
        {missingKeys.length > 0 && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            These configured settings are missing and cannot be added from this
            page: {missingKeys.join(", ")}.
          </div>
        )}

        {placeholderSetting && (
          <div className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 sm:flex-row sm:items-center sm:justify-between">
            <p>
              A placeholder setting (key and value both equal to
              <code className="mx-1 rounded bg-amber-100 px-1">string</code>)
              is present.
            </p>
            <button
              type="button"
              onClick={() => deleteDummyMutation.mutate(placeholderSetting)}
              disabled={deleteDummyMutation.isPending}
              className="shrink-0 rounded-lg border border-amber-300 px-3 py-2 text-xs font-semibold hover:bg-amber-100 disabled:opacity-50"
            >
              {deleteDummyMutation.isPending
                ? "Removing..."
                : "Remove placeholder"}
            </button>
          </div>
        )}

        <section className="rounded-2xl border border-[#0E4A6815] bg-white p-5 shadow-2xs sm:p-6">
          <h2 className="text-base font-semibold text-[#083952]">
            Brand Identity
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {identityFields.map((field) => (
              <label key={field.key} className="block">
                <span className="mb-1.5 block text-xs font-semibold text-[#083952]">
                  {field.label}
                </span>
                <input
                  type={field.type}
                  value={values[field.key]}
                  onChange={(event) => updateValue(field.key, event.target.value)}
                  required={field.key === "site_brand_name"}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#083952] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
                />
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[#0E4A6815] bg-white p-5 shadow-2xs sm:p-6">
          <h2 className="text-base font-semibold text-[#083952]">
            Contact Information
          </h2>
          <p className="mt-1 text-xs text-[#64748B]">
            Phone and WhatsApp can be different. Leave a field empty to hide
            that contact option.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {contactFields.map((field) => (
              <label key={field.key} className="block">
                <span className="mb-1.5 block text-xs font-semibold text-[#083952]">
                  {field.label}
                </span>
                <input
                  type={field.type}
                  value={values[field.key]}
                  onChange={(event) => updateValue(field.key, event.target.value)}
                  placeholder={
                    field.type === "tel"
                      ? "Enter phone number"
                      : field.type === "email"
                        ? "Enter contact email"
                        : field.key === "site_working_hours"
                          ? "Enter working hours"
                          : "Enter business location"
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#083952] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
                />
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[#0E4A6815] bg-white p-5 shadow-2xs sm:p-6">
          <h2 className="text-base font-semibold text-[#083952]">
            Social Links
          </h2>
          <p className="mt-1 text-xs text-[#64748B]">
            Enter a profile URL, or leave it empty to hide it.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {socialFields.map((field) => (
              <label key={field.key} className="block">
                <span className="mb-1.5 block text-xs font-semibold text-[#083952]">
                  {field.label}
                </span>
                <input
                  type={field.type}
                  value={values[field.key]}
                  onChange={(event) => updateValue(field.key, event.target.value)}
                  placeholder="https://"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#083952] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
                />
              </label>
            ))}
          </div>
        </section>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={
              saveMutation.isPending ||
              !settingsQuery.data ||
              missingKeys.length > 0
            }
            className="inline-flex items-center gap-2 rounded-xl bg-[#D48C28] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#B9741A] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FiSave className="h-4 w-4" />
            {saveMutation.isPending ? "Saving..." : "Save Site Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
