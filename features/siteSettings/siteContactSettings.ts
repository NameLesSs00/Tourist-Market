import { getSiteSettingSeedValue } from "@/shared/utils/siteSettingsSeed";

export const SITE_CONTACT_SETTING_FIELDS = [
  {
    key: "site_brand_name",
    label: "Site brand name",
    type: "text",
    group: "identity",
  },
  {
    key: "site_contact_phone",
    label: "Phone number",
    type: "tel",
    group: "contact",
  },
  {
    key: "site_contact_whatsapp",
    label: "WhatsApp number",
    type: "tel",
    group: "contact",
  },
  {
    key: "site_contact_email",
    label: "Contact email",
    type: "email",
    group: "contact",
  },
  {
    key: "site_contact_location",
    label: "Business location",
    type: "text",
    group: "contact",
  },
  {
    key: "site_working_hours",
    label: "Working hours",
    type: "text",
    group: "contact",
  },
  {
    key: "site_social_facebook",
    label: "Facebook",
    type: "url",
    group: "social",
  },
  {
    key: "site_social_instagram",
    label: "Instagram",
    type: "url",
    group: "social",
  },
  {
    key: "site_social_x",
    label: "X",
    type: "url",
    group: "social",
  },
  {
    key: "site_social_youtube",
    label: "YouTube",
    type: "url",
    group: "social",
  },
  {
    key: "site_social_telegram",
    label: "Telegram",
    type: "url",
    group: "social",
  },
  {
    key: "site_social_tiktok",
    label: "TikTok",
    type: "url",
    group: "social",
  },
] as const;

export type SiteContactSettingKey =
  (typeof SITE_CONTACT_SETTING_FIELDS)[number]["key"];

export const SITE_CONTACT_SETTING_DEFAULTS: Record<
  SiteContactSettingKey,
  string
> = {
  site_brand_name: getSiteSettingSeedValue("site_brand_name"),
  site_contact_phone: getSiteSettingSeedValue("site_contact_phone"),
  site_contact_whatsapp: getSiteSettingSeedValue("site_contact_whatsapp"),
  site_contact_email: getSiteSettingSeedValue("site_contact_email"),
  site_contact_location: getSiteSettingSeedValue("site_contact_location"),
  site_working_hours: getSiteSettingSeedValue("site_working_hours"),
  site_social_facebook: getSiteSettingSeedValue("site_social_facebook"),
  site_social_instagram: getSiteSettingSeedValue("site_social_instagram"),
  site_social_x: getSiteSettingSeedValue("site_social_x"),
  site_social_youtube: getSiteSettingSeedValue("site_social_youtube"),
  site_social_telegram: getSiteSettingSeedValue("site_social_telegram"),
  site_social_tiktok: getSiteSettingSeedValue("site_social_tiktok"),
};

export interface PublicSiteContactSettings {
  brandName: string;
  phone: string;
  whatsapp: string;
  email: string;
  location: string;
  workingHours: string;
  socials: {
    facebook: string;
    instagram: string;
    x: string;
    youtube: string;
    telegram: string;
    tiktok: string;
  };
}
