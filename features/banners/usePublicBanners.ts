"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getBanners } from "@/clientApi/bannerApi";
import type { BannerItem } from "@/models/banner";

export const PUBLIC_BANNERS_KEY = ["public-banners"] as const;

export function usePublicBanners(locale: string = "en") {
  const normalizedLang = (locale || "en").toLowerCase().split("-")[0];
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const query = useQuery<BannerItem[]>({
    queryKey: [...PUBLIC_BANNERS_KEY, normalizedLang],
    queryFn: async () => {
      const page = await getBanners({
        language: normalizedLang,
        isActive: true,
        pageNumber: 1,
        pageSize: 20,
      });
      return (page?.items || [])
        .filter((b) => b.isActive !== false)
        .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
    },
    enabled: mounted,
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  const banners = useMemo(() => {
    if (!mounted) return [];
    return query.data ?? [];
  }, [mounted, query.data]);

  return {
    banners,
    isLoading: !mounted || query.isLoading,
    isError: query.isError,
  };
}
