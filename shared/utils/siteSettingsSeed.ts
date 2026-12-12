import SITE_SETTINGS_SEED from "@/seeding/site-settings.seed.json";

export function getSiteSettingSeedValue(key: string): string {
  return SITE_SETTINGS_SEED.find((setting) => setting.key === key)?.value ?? "";
}
