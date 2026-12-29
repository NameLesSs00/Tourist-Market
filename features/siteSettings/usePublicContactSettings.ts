"use client";

import { useEffect, useState } from "react";
import {
  SITE_CONTACT_SETTING_DEFAULTS,
  type PublicSiteContactSettings,
  type SiteContactSettingKey,
} from "./siteContactSettings";
import { useAllPublicSiteSettings } from "./usePublicSiteSetting";

export function usePublicContactSettings(): PublicSiteContactSettings {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { byKey } = useAllPublicSiteSettings();

  const value = (key: SiteContactSettingKey): string => {
    if (!mounted) return SITE_CONTACT_SETTING_DEFAULTS[key];
    const item = byKey.get(key);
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
