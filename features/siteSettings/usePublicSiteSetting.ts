import { useQuery } from "@tanstack/react-query";
import { getSiteSettingByKey } from "@/clientApi/siteSettingApi";
import type { LangCode } from "@/models/localization";
import { parsePageContentSetting } from "./useSiteSettingAdmin";

export function usePublicPageContent(
  settingKey: string,
  locale: string,
  fallbacks?: {
    tagline?: string;
    title?: string;
    description?: string;
  }
) {
  const query = useQuery({
    queryKey: ["public", "site-settings", "by-key", settingKey],
    queryFn: () => getSiteSettingByKey(settingKey),
    staleTime: 5 * 60 * 1000,
    enabled: Boolean(settingKey),
  });

  const parsed = parsePageContentSetting(query.data);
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
