"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCountries } from "@/clientApi/countryApi";
import type { CountryItem } from "@/models/country";

export const PUBLIC_COUNTRIES_KEY = ["public-countries"] as const;
const CACHE_PREFIX = "tm_countries_cache_v2_";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

interface CachedCountriesPayload {
  timestamp: number;
  items: CountryItem[];
}

function readCachedCountries(lang: string): CountryItem[] | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const raw = window.localStorage.getItem(`${CACHE_PREFIX}${lang}`);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as CachedCountriesPayload;
    if (
      !parsed ||
      !Array.isArray(parsed.items) ||
      parsed.items.length === 0 ||
      Date.now() - parsed.timestamp > CACHE_TTL_MS
    ) {
      return undefined;
    }
    return parsed.items;
  } catch {
    return undefined;
  }
}

function writeCachedCountries(lang: string, items: CountryItem[]): void {
  if (typeof window === "undefined" || items.length === 0) return;
  try {
    const payload: CachedCountriesPayload = {
      timestamp: Date.now(),
      items,
    };
    window.localStorage.setItem(`${CACHE_PREFIX}${lang}`, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearPublicCountriesCache(): void {
  if (typeof window === "undefined") return;
  try {
    for (const lang of ["en", "fr", "de", "ru"]) {
      window.localStorage.removeItem(`${CACHE_PREFIX}${lang}`);
    }
  } catch {
    // Ignore storage errors
  }
}

function sortCountries(items: CountryItem[], lang: string): CountryItem[] {
  return [...items].sort((a, b) =>
    (a.name || "").localeCompare(b.name || "", lang, { sensitivity: "base" })
  );
}

/**
 * Unified, cached public hook for fetching all countries & dial prefixes.
 * Loads once per locale and caches in React Query + localStorage for 24 hours.
 */
export function usePublicCountries(locale: string = "en") {
  const normalizedLang = (locale || "en").toLowerCase().split("-")[0];
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cachedInitial = useMemo(
    () => (mounted ? readCachedCountries(normalizedLang) : undefined),
    [mounted, normalizedLang]
  );

  const query = useQuery<CountryItem[]>({
    queryKey: [...PUBLIC_COUNTRIES_KEY, normalizedLang],
    queryFn: async () => {
      const list = await getCountries(normalizedLang);
      const sorted = sortCountries(list, normalizedLang);
      writeCachedCountries(normalizedLang, sorted);
      return sorted;
    },
    initialData: cachedInitial,
    staleTime: CACHE_TTL_MS,
    gcTime: CACHE_TTL_MS,
    refetchOnWindowFocus: false,
  });

  const countries = useMemo(() => {
    if (!mounted) return [];
    return query.data ?? cachedInitial ?? [];
  }, [mounted, query.data, cachedInitial]);

  return {
    data: countries,
    countries,
    isLoading: !mounted || (query.isLoading && countries.length === 0),
    isError: query.isError,
    refetch: query.refetch,
  };
}
