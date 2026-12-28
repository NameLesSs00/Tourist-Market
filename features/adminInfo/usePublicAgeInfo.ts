import { useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAdminInfoByModule } from "@/clientApi/adminInfoApi";
import { InfoModule, InfoType, type AdminInfoItem } from "@/models/adminInfo";

const YEARS_UNIT: Record<string, string> = {
  en: "yrs",
  fr: "ans",
  de: "J.",
  ru: "лет",
};

const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

function readCachedModule(module: InfoModule): { items: AdminInfoItem[]; savedAt: number } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(`tm_age_info_${module}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { items?: AdminInfoItem[]; savedAt?: number };
    if (Array.isArray(parsed.items) && typeof parsed.savedAt === "number") {
      return { items: parsed.items, savedAt: parsed.savedAt };
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function writeCachedModule(module: InfoModule, items: AdminInfoItem[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      `tm_age_info_${module}`,
      JSON.stringify({ items, savedAt: Date.now() })
    );
  } catch {
    // Ignore storage quota errors
  }
}

function formatRange(
  item: AdminInfoItem | undefined,
  locale: string
): string | null {
  if (!item) return null;
  const from = Math.round(item.from);
  const to = Math.round(item.to);
  const unit = YEARS_UNIT[locale] || YEARS_UNIT.en;
  if (to <= 0 && from > 0) return `${from}+ ${unit}`;
  return `${from}-${to} ${unit}`;
}

export function formatAgeLabel(
  baseLabel: string,
  range: string | null | undefined
): string {
  return range ? `${baseLabel} (${range})` : baseLabel;
}

export function usePublicAgeRanges(module: InfoModule, locale: string = "en") {
  const query = useQuery({
    queryKey: ["public", "age-info", "by-module", module],
    queryFn: async () => {
      const cached = readCachedModule(module);
      if (cached && Date.now() - cached.savedAt < CACHE_TTL_MS) {
        return cached.items;
      }

      const items = await getAdminInfoByModule(module);
      writeCachedModule(module, items);
      return items;
    },
    staleTime: CACHE_TTL_MS,
    gcTime: CACHE_TTL_MS,
  });

  useEffect(() => {
    if (query.data && query.data.length > 0) {
      writeCachedModule(module, query.data);
    }
  }, [module, query.data]);

  const ranges = useMemo(() => {
    const items = query.data ?? [];
    const byType = new Map<InfoType, AdminInfoItem>();
    for (const item of items) {
      if (!byType.has(item.type)) {
        byType.set(item.type, item);
      }
    }
    return {
      adult: formatRange(byType.get(InfoType.Adult), locale),
      child: formatRange(byType.get(InfoType.Child), locale),
      infant: formatRange(byType.get(InfoType.Inf), locale),
    };
  }, [query.data, locale]);

  return {
    ...query,
    ...ranges,
  };
}
