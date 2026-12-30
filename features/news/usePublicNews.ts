"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getNews } from "@/clientApi/newsApi";
import type { NewsItem } from "@/models/news";

export const PUBLIC_NEWS_KEY = ["public-news"] as const;

export function usePublicNews(
  locale: string = "en",
  options?: { enabled?: boolean }
) {
  const normalizedLang = (locale || "en").toLowerCase().split("-")[0];
  const [mounted, setMounted] = useState(false);
  const isEnabled = options?.enabled ?? true;

  useEffect(() => {
    setMounted(true);
  }, []);

  const query = useQuery<NewsItem[]>({
    queryKey: [...PUBLIC_NEWS_KEY, normalizedLang],
    queryFn: async () => {
      const page = await getNews({
        language: normalizedLang,
        pageNumber: 1,
        pageSize: 50,
      });
      return (page?.items || [])
        .filter((item) => Boolean(item.description?.trim()))
        .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
    },
    enabled: mounted && isEnabled,
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  const items = useMemo(() => {
    if (!mounted) return [];
    return query.data ?? [];
  }, [mounted, query.data]);

  return {
    items,
    isLoading: !mounted || query.isLoading,
    isError: query.isError,
  };
}
