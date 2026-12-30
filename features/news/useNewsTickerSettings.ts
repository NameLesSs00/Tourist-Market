"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createSiteSetting,
  getSiteSettingByKey,
  updateSiteSetting,
} from "@/clientApi/siteSettingApi";
import { extractErrorMessage } from "@/features/auth/useAuth";
import {
  clearPublicSiteSettingsCache,
  PUBLIC_SITE_SETTINGS_QUERY_KEY,
  useAllPublicSiteSettings,
} from "@/features/siteSettings/usePublicSiteSetting";
import { SITE_SETTINGS_KEY } from "@/features/siteSettings/useSiteSettingAdmin";

export const NEWS_TICKER_ENABLED_KEY = "site_news_ticker_enabled";
export const NEWS_TICKER_SPEED_KEY = "site_news_ticker_speed";
export const ADMIN_NEWS_TICKER_SETTINGS_KEY = [
  "admin",
  "news-ticker-settings",
] as const;

export const MIN_NEWS_SPEED = 0.4;
export const MAX_NEWS_SPEED = 2.5;
export const DEFAULT_NEWS_SPEED = 1;

export function parseNewsTickerEnabled(raw?: string | null): boolean {
  if (!raw) return true;
  const normalized = raw.trim().toLowerCase();
  return normalized !== "false" && normalized !== "0" && normalized !== "off";
}

export function parseNewsTickerSpeed(raw?: string | null): number {
  if (!raw) return DEFAULT_NEWS_SPEED;
  const num = Number.parseFloat(raw.trim());
  if (!Number.isFinite(num) || num <= 0) return DEFAULT_NEWS_SPEED;
  return Math.min(MAX_NEWS_SPEED, Math.max(MIN_NEWS_SPEED, Number(num.toFixed(2))));
}

/**
 * Public hook reading News Ticker visibility & speed from the unified
 * Site Settings cache (zero extra API requests).
 */
export function usePublicNewsTickerSettings() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { byKey, isLoading } = useAllPublicSiteSettings();

  if (!mounted) {
    return {
      isEnabled: false,
      speed: DEFAULT_NEWS_SPEED,
      isLoading: true,
    };
  }

  const enabledItem = byKey.get(NEWS_TICKER_ENABLED_KEY);
  const speedItem = byKey.get(NEWS_TICKER_SPEED_KEY);

  return {
    isEnabled: parseNewsTickerEnabled(enabledItem?.value),
    speed: parseNewsTickerSpeed(speedItem?.value),
    isLoading,
  };
}

/**
 * Admin hook fetching live News Ticker visibility & speed directly from /Settings/by-key.
 */
export function useAdminNewsTickerSettings() {
  return useQuery({
    queryKey: ADMIN_NEWS_TICKER_SETTINGS_KEY,
    queryFn: async () => {
      const [enabledItem, speedItem] = await Promise.all([
        getSiteSettingByKey(NEWS_TICKER_ENABLED_KEY),
        getSiteSettingByKey(NEWS_TICKER_SPEED_KEY),
      ]);
      return {
        isEnabled: parseNewsTickerEnabled(enabledItem?.value),
        speed: parseNewsTickerSpeed(speedItem?.value),
        enabledSettingId: enabledItem?.id ?? null,
        speedSettingId: speedItem?.id ?? null,
      };
    },
    staleTime: 60 * 1000,
  });
}

async function upsertSetting(key: string, value: string) {
  const existing = await getSiteSettingByKey(key);
  if (existing?.id) {
    return updateSiteSetting(existing.id, { key, value });
  }
  return createSiteSetting({ key, value });
}

export function useUpdateNewsTickerSettingsMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: { isEnabled?: boolean; speed?: number }) => {
      const tasks: Promise<unknown>[] = [];
      if (typeof input.isEnabled === "boolean") {
        tasks.push(
          upsertSetting(
            NEWS_TICKER_ENABLED_KEY,
            input.isEnabled ? "true" : "false"
          )
        );
      }
      if (typeof input.speed === "number") {
        const clamped = parseNewsTickerSpeed(String(input.speed));
        tasks.push(upsertSetting(NEWS_TICKER_SPEED_KEY, String(clamped)));
      }
      await Promise.all(tasks);
      return input;
    },
    onSuccess: (input) => {
      clearPublicSiteSettingsCache();
      queryClient.invalidateQueries({ queryKey: ADMIN_NEWS_TICKER_SETTINGS_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLIC_SITE_SETTINGS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: SITE_SETTINGS_KEY });

      if (typeof input.isEnabled === "boolean") {
        toast.success(
          input.isEnabled
            ? "News Ticker is now visible on the website."
            : "News Ticker is now hidden from the website."
        );
      } else if (typeof input.speed === "number") {
        toast.success(`News Ticker speed updated to ${input.speed.toFixed(1)}x.`);
      }
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to update News Ticker settings.");
    },
  });
}
