"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getFaqCategories,
  getWebsiteFaqs,
  markWebsiteFaqHelpful,
} from "@/clientApi/websiteFaqApi";
import type {
  FaqCategoryItem,
  WebsiteFaqItem,
  WebsiteFaqQueryParams,
} from "@/models/websiteFaq";

export const PUBLIC_FAQ_CATEGORIES_KEY = ["public-faq-categories"] as const;
export const PUBLIC_WEBSITE_FAQS_KEY = ["public-website-faqs"] as const;

const HELPFUL_STORAGE_KEY = "tm_website_faq_helpful_ids";

export function readVotedFaqIds(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(HELPFUL_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "number") : [];
  } catch {
    return [];
  }
}

export function saveVotedFaqId(id: number): void {
  if (typeof window === "undefined") return;
  try {
    const existing = new Set(readVotedFaqIds());
    existing.add(id);
    window.localStorage.setItem(
      HELPFUL_STORAGE_KEY,
      JSON.stringify(Array.from(existing))
    );
  } catch {
    // Ignore storage errors
  }
}

export function usePublicFaqCategories(locale: string = "en") {
  const lang = (locale || "en").toLowerCase().split("-")[0];

  const query = useQuery<FaqCategoryItem[]>({
    queryKey: [...PUBLIC_FAQ_CATEGORIES_KEY, lang],
    queryFn: async () => {
      const page = await getFaqCategories({
        language: lang,
        pageNumber: 1,
        pageSize: 50,
      });
      return page?.items || [];
    },
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  return {
    categories: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
  };
}

export function usePublicWebsiteFaqs(
  params: Omit<WebsiteFaqQueryParams, "language"> = {},
  locale: string = "en"
) {
  const lang = (locale || "en").toLowerCase().split("-")[0];

  const query = useQuery<WebsiteFaqItem[]>({
    queryKey: [...PUBLIC_WEBSITE_FAQS_KEY, lang, params],
    queryFn: async () => {
      const page = await getWebsiteFaqs({
        ...params,
        language: lang,
        pageNumber: params.pageNumber ?? 1,
        pageSize: params.pageSize ?? 50,
      });
      return [...(page?.items || [])].sort(
        (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
      );
    },
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  return {
    items: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  };
}

export function useMarkWebsiteFaqHelpfulMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => markWebsiteFaqHelpful(id),
    onSuccess: (res) => {
      saveVotedFaqId(res.id);
      queryClient.invalidateQueries({ queryKey: PUBLIC_WEBSITE_FAQS_KEY });
    },
  });
}
