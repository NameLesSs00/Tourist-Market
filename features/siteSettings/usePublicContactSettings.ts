"use client";

import { useQueries } from "@tanstack/react-query";
import { getSiteSettingByKey } from "@/clientApi/siteSettingApi";
import {
  SITE_CONTACT_SETTING_DEFAULTS,
  SITE_CONTACT_SETTING_FIELDS,
  type PublicSiteContactSettings,
  type SiteContactSettingKey,
} from "./siteContactSettings";
import type { SiteSettingItem } from "@/models/siteSetting";

const PUBLIC_CONTACT_SETTINGS_STALE_TIME = 5 * 60 * 1000;

export function usePublicContactSettings(): PublicSiteContactSettings {
  const queries = useQueries({
    queries: SITE_CONTACT_SETTING_FIELDS.map(({ key }) => ({
      queryKey: ["public", "site-settings", "by-key", key],
      queryFn: () => getSiteSettingByKey(key),
      staleTime: PUBLIC_CONTACT_SETTINGS_STALE_TIME,
    })),
  });

  const settings = Object.fromEntries(
    SITE_CONTACT_SETTING_FIELDS.map(({ key }, index) => [
      key,
      queries[index]?.data,
    ])
  ) as Partial<Record<SiteContactSettingKey, SiteSettingItem | null>>;

  const value = (key: SiteContactSettingKey): string => {
    const item = settings[key];
    if (!item) return SITE_CONTACT_SETTING_DEFAULTS[key];
    const configuredValue = item.value.trim();
    return configuredValue === "#" ? "" : configuredValue;
  };

  const whatsapp = value("site_contact_whatsapp");

  return {
    brandName: value("site_brand_name"),
    phone: value("site_contact_phone"),
    whatsapp,
    email: value("site_contact_email"),
    location: value("site_contact_location"),
    workingHours: value("site_working_hours"),
    socials: {
      facebook: value("site_social_facebook"),
      instagram: value("site_social_instagram"),
      x: value("site_social_x"),
      youtube: value("site_social_youtube"),
      telegram: value("site_social_telegram"),
      tiktok: value("site_social_tiktok"),
    },
  };
}
