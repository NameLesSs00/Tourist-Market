"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAllSiteSettings } from "@/clientApi/siteSettingApi";
import type { LangCode, LocalizedText } from "@/models/localization";
import type {
  PageContentSettingValue,
  SiteSettingItem,
} from "@/models/siteSetting";

export const PUBLIC_SITE_SETTINGS_QUERY_KEY = [
  "public",
  "site-settings",
  "all",
] as const;

const CACHE_STORAGE_KEY = "tm_site_settings_all";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const EMPTY_LOCALIZED: LocalizedText = { en: "", fr: "", de: "", ru: "" };

function readCachedSiteSettings(): {
  items: SiteSettingItem[];
  savedAt: number;
} | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      items?: SiteSettingItem[];
      savedAt?: number;
    };
    if (Array.isArray(parsed.items) && typeof parsed.savedAt === "number") {
      return { items: parsed.items, savedAt: parsed.savedAt };
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function writeCachedSiteSettings(items: SiteSettingItem[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      CACHE_STORAGE_KEY,
      JSON.stringify({ items, savedAt: Date.now() })
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function clearPublicSiteSettingsCache() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(CACHE_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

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

export function useAllPublicSiteSettings() {
  const query = useQuery({
    queryKey: PUBLIC_SITE_SETTINGS_QUERY_KEY,
    queryFn: async () => {
      const cached = readCachedSiteSettings();
      if (cached && Date.now() - cached.savedAt < CACHE_TTL_MS) {
        return cached.items;
      }

      const items = await getAllSiteSettings();
      writeCachedSiteSettings(items);
      return items;
    },
    staleTime: CACHE_TTL_MS,
    gcTime: CACHE_TTL_MS,
  });

  useEffect(() => {
    if (query.data && query.data.length > 0) {
      writeCachedSiteSettings(query.data);
    }
  }, [query.data]);

  const byKey = useMemo(() => {
    const map = new Map<string, SiteSettingItem>();
    for (const item of query.data ?? []) {
      map.set(item.key, item);
    }
    return map;
  }, [query.data]);

  return {
    ...query,
    items: query.data ?? [],
    byKey,
  };
}

export function usePublicSiteSetting(settingKey: string) {
  const query = useAllPublicSiteSettings();
  const item = settingKey ? query.byKey.get(settingKey) ?? null : null;
  return {
    ...query,
    data: item,
  };
}

export function usePublicPageContent(
  settingKey: string,
  locale: string,
  fallbacks?: {
    tagline?: string;
    title?: string;
    description?: string;
  }
) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const query = usePublicSiteSetting(settingKey);
  const parsed = parsePageContentSetting(mounted ? query.data : null);
  const lang = (["en", "fr", "de", "ru"].includes(locale) ? locale : "en") as LangCode;

  const pick = (
    locObj: { en?: string; fr?: string; de?: string; ru?: string } | undefined,
    fallback?: string
  ) => {
    const val = locObj?.[lang]?.trim() || locObj?.en?.trim();
    return val || fallback || "";
  };

  return {
    ...query,
    tagline: pick(parsed.tagline, fallbacks?.tagline),
    title: pick(parsed.title, fallbacks?.title),
    description: pick(parsed.description, fallbacks?.description),
  };
}
