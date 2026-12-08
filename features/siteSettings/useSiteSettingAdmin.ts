import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createSiteSetting,
  getSiteSettingByKey,
  updateSiteSetting,
} from "@/clientApi/siteSettingApi";
import { extractErrorMessage } from "@/shared/utils/errorUtils";
import type {
  PageContentSettingValue,
  SiteSettingItem,
} from "@/models/siteSetting";
import type { LocalizedText } from "@/models/localization";

export const SITE_SETTINGS_KEY = ["admin", "site-settings"] as const;

const EMPTY_LOCALIZED: LocalizedText = { en: "", fr: "", de: "", ru: "" };

export function parsePageContentSetting(
  item?: SiteSettingItem | null
): PageContentSettingValue {
  if (!item?.value) {
    return {
      tagline: { ...EMPTY_LOCALIZED },
      title: { ...EMPTY_LOCALIZED },
      description: { ...EMPTY_LOCALIZED },
    };
  }
  try {
    const parsed = JSON.parse(item.value) as Partial<PageContentSettingValue>;
    return {
      tagline: { ...EMPTY_LOCALIZED, ...(parsed.tagline || {}) },
      title: { ...EMPTY_LOCALIZED, ...(parsed.title || {}) },
      description: { ...EMPTY_LOCALIZED, ...(parsed.description || {}) },
    };
  } catch {
    return {
      tagline: { ...EMPTY_LOCALIZED },
      title: { ...EMPTY_LOCALIZED },
      description: { ...EMPTY_LOCALIZED },
    };
  }
}

export function useSiteSettingByKeyQuery(key: string) {
  return useQuery({
    queryKey: [...SITE_SETTINGS_KEY, "by-key", key],
    queryFn: () => getSiteSettingByKey(key),
    enabled: Boolean(key),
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
      qc.invalidateQueries({
        queryKey: [...SITE_SETTINGS_KEY, "by-key", vars.key],
      });
    },
    onError: (err: unknown) => {
      toast.error(extractErrorMessage(err, "Failed to save page settings."));
    },
  });
}
