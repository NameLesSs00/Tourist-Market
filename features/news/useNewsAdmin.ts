"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createNews,
  deleteNews,
  getNews,
  getNewsAllLanguages,
  reorderNews,
  updateNews,
} from "@/clientApi/newsApi";
import { extractErrorMessage } from "@/features/auth/useAuth";
import { LANGS, type LocalizedText } from "@/models/localization";
import type {
  NewsCreateRequest,
  NewsQueryParams,
  NewsUpdateRequest,
} from "@/models/news";
import { PUBLIC_NEWS_KEY } from "./usePublicNews";

export const ADMIN_NEWS_KEY = ["admin-news"] as const;

export function fillMissingNewsLanguages(text: LocalizedText): LocalizedText {
  const fallback = text.en?.trim() || "";
  const result: LocalizedText = { ...text };
  for (const lang of LANGS) {
    if (!result[lang] || !result[lang].trim()) {
      result[lang] = fallback;
    }
  }
  return result;
}

export function useAdminNewsQuery(params: NewsQueryParams = {}) {
  return useQuery({
    queryKey: [...ADMIN_NEWS_KEY, "list", params],
    queryFn: () => getNews(params),
    placeholderData: keepPreviousData,
  });
}

export function useNewsAllLanguagesQuery(id: number | null) {
  return useQuery({
    queryKey: [...ADMIN_NEWS_KEY, "detail", id],
    queryFn: () => (id !== null ? getNewsAllLanguages(id) : null),
    enabled: id !== null,
  });
}

export function useCreateNewsMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: NewsCreateRequest) =>
      createNews({
        displayOrder: body.displayOrder,
        description: fillMissingNewsLanguages(body.description),
      }),
    onSuccess: () => {
      toast.success("News item created successfully.");
      queryClient.invalidateQueries({ queryKey: ADMIN_NEWS_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLIC_NEWS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to create news item.");
    },
  });
}

export function useUpdateNewsMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: NewsUpdateRequest }) =>
      updateNews(id, {
        description: fillMissingNewsLanguages(body.description),
      }),
    onSuccess: () => {
      toast.success("News item updated successfully.");
      queryClient.invalidateQueries({ queryKey: ADMIN_NEWS_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLIC_NEWS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to update news item.");
    },
  });
}

export function useDeleteNewsMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteNews(id),
    onSuccess: () => {
      toast.success("News item deleted successfully.");
      queryClient.invalidateQueries({ queryKey: ADMIN_NEWS_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLIC_NEWS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to delete news item.");
    },
  });
}

export function useReorderNewsMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      newDisplayOrder,
    }: {
      id: number;
      newDisplayOrder: number;
    }) => reorderNews(id, newDisplayOrder),
    onSuccess: () => {
      toast.success("News order updated.");
      queryClient.invalidateQueries({ queryKey: ADMIN_NEWS_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLIC_NEWS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to reorder news item.");
    },
  });
}
