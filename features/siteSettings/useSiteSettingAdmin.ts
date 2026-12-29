import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createSiteSetting,
  deleteSiteSetting,
  getAllSiteSettings,
  getSiteSettingByKey,
  updateSiteSetting,
} from "@/clientApi/siteSettingApi";
import { extractErrorMessage } from "@/shared/utils/errorUtils";
import {
  SITE_CONTACT_SETTING_FIELDS,
  type SiteContactSettingKey,
} from "./siteContactSettings";
import {
  clearPublicSiteSettingsCache,
  parsePageContentSetting,
  PUBLIC_SITE_SETTINGS_QUERY_KEY,
} from "./usePublicSiteSetting";
import type {
  PageContentSettingValue,
  SiteSettingItem,
} from "@/models/siteSetting";

export const SITE_SETTINGS_KEY = ["admin", "site-settings"] as const;
export { parsePageContentSetting };

export function useSiteSettingByKeyQuery(key: string) {
  return useQuery({
    queryKey: [...SITE_SETTINGS_KEY, "by-key", key],
    queryFn: () => getSiteSettingByKey(key),
    enabled: Boolean(key),
  });
}

export function useSiteContactSettingsQuery() {
  return useQuery({
    queryKey: [...SITE_SETTINGS_KEY, "contact"],
    queryFn: getAllSiteSettings,
  });
}

export function useSaveSiteContactSettingsMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      values,
      existingSettings,
    }: {
      values: Record<SiteContactSettingKey, string>;
      existingSettings: SiteSettingItem[];
    }) => {
      if (!values.site_brand_name.trim()) {
        throw new Error("The site brand name cannot be empty.");
      }

      const settingsByKey = new Map(
        existingSettings.map((setting) => [setting.key, setting] as const)
      );
      const missingKeys = SITE_CONTACT_SETTING_FIELDS.filter(
        ({ key }) => !settingsByKey.has(key)
      ).map(({ key }) => key);
      if (missingKeys.length > 0) {
        throw new Error(`Cannot save; missing settings: ${missingKeys.join(", ")}`);
      }

      for (const { key } of SITE_CONTACT_SETTING_FIELDS) {
        const existing = settingsByKey.get(key);
        if (!existing) {
          throw new Error(`Cannot save missing setting: ${key}`);
        }
        const value = values[key].trim();

        await updateSiteSetting(existing.id, { key, value });
      }
    },
    onSuccess: () => {
      toast.success("Site settings saved.");
      clearPublicSiteSettingsCache();
      void qc.invalidateQueries({ queryKey: SITE_SETTINGS_KEY });
      void qc.invalidateQueries({ queryKey: PUBLIC_SITE_SETTINGS_QUERY_KEY });
    },
    onError: (err: unknown) => {
      void qc.invalidateQueries({ queryKey: SITE_SETTINGS_KEY });
      toast.error(extractErrorMessage(err, "Failed to save site settings."));
    },
  });
}

export function useDeleteDummySiteSettingMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (setting: SiteSettingItem) => {
      if (setting.key !== "string" || setting.value !== "string") {
        throw new Error("Only the known placeholder setting can be removed here.");
      }
      await deleteSiteSetting(setting.id);
    },
    onSuccess: () => {
      toast.success("Placeholder setting removed.");
      clearPublicSiteSettingsCache();
      void qc.invalidateQueries({ queryKey: SITE_SETTINGS_KEY });
      void qc.invalidateQueries({ queryKey: PUBLIC_SITE_SETTINGS_QUERY_KEY });
    },
    onError: (err: unknown) => {
      toast.error(extractErrorMessage(err, "Failed to remove placeholder setting."));
    },
  });
}

export function useSavePageContentSettingMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      existingId,
      key,
      content,
    }: {
      existingId?: number | null;
      key: string;
      content: PageContentSettingValue;
    }) => {
      const value = JSON.stringify(content);
      if (existingId) {
        return updateSiteSetting(existingId, { key, value });
      }
      return createSiteSetting({ key, value });
    },
    onSuccess: (_res, vars) => {
      toast.success("Page title and description saved.");
      clearPublicSiteSettingsCache();
      void qc.invalidateQueries({
        queryKey: [...SITE_SETTINGS_KEY, "by-key", vars.key],
      });
      void qc.invalidateQueries({ queryKey: PUBLIC_SITE_SETTINGS_QUERY_KEY });
    },
    onError: (err: unknown) => {
      toast.error(extractErrorMessage(err, "Failed to save page settings."));
    },
  });
}
