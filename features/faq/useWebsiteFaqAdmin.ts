"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createFaqCategory,
  createWebsiteFaq,
  deleteFaqCategory,
  deleteWebsiteFaq,
  deleteWebsiteFaqImage,
  getFaqCategories,
  getFaqCategoryAllLanguages,
  getWebsiteFaqAllLanguages,
  getWebsiteFaqs,
  reorderWebsiteFaq,
  updateFaqCategory,
  updateWebsiteFaq,
} from "@/clientApi/websiteFaqApi";
import { extractErrorMessage } from "@/features/auth/useAuth";
import { LANGS, type LocalizedText } from "@/models/localization";
import type {
  FaqCategoryQueryParams,
  FaqCategoryUpsertRequest,
  WebsiteFaqQueryParams,
  WebsiteFaqUpsertPayload,
} from "@/models/websiteFaq";
import {
  PUBLIC_FAQ_CATEGORIES_KEY,
  PUBLIC_WEBSITE_FAQS_KEY,
} from "./useWebsiteFaqs";

export const ADMIN_FAQ_CATEGORIES_KEY = ["admin-faq-categories"] as const;
export const ADMIN_WEBSITE_FAQS_KEY = ["admin-website-faqs"] as const;

function fillMissingLocales(text: LocalizedText): LocalizedText {
  const fallback = text.en?.trim() || "";
  const out: LocalizedText = { ...text };
  for (const lang of LANGS) {
    if (!out[lang] || !out[lang].trim()) {
      out[lang] = fallback;
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// FAQ Categories Admin Hooks
// ---------------------------------------------------------------------------

export function useAdminFaqCategoriesQuery(params: FaqCategoryQueryParams = {}) {
  return useQuery({
    queryKey: [...ADMIN_FAQ_CATEGORIES_KEY, "list", params],
    queryFn: () => getFaqCategories(params),
    placeholderData: keepPreviousData,
  });
}

export function useFaqCategoryAllLanguagesQuery(id: number | null) {
  return useQuery({
    queryKey: [...ADMIN_FAQ_CATEGORIES_KEY, "translations", id],
    queryFn: () => (id !== null ? getFaqCategoryAllLanguages(id) : null),
    enabled: id !== null,
  });
}

export function useCreateFaqCategoryMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: FaqCategoryUpsertRequest) =>
      createFaqCategory({ name: fillMissingLocales(body.name) }),
    onSuccess: () => {
      toast.success("FAQ category created.");
      qc.invalidateQueries({ queryKey: ADMIN_FAQ_CATEGORIES_KEY });
      qc.invalidateQueries({ queryKey: PUBLIC_FAQ_CATEGORIES_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to create FAQ category.");
    },
  });
}

export function useUpdateFaqCategoryMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: FaqCategoryUpsertRequest }) =>
      updateFaqCategory(id, { name: fillMissingLocales(body.name) }),
    onSuccess: () => {
      toast.success("FAQ category updated.");
      qc.invalidateQueries({ queryKey: ADMIN_FAQ_CATEGORIES_KEY });
      qc.invalidateQueries({ queryKey: PUBLIC_FAQ_CATEGORIES_KEY });
      qc.invalidateQueries({ queryKey: ADMIN_WEBSITE_FAQS_KEY });
      qc.invalidateQueries({ queryKey: PUBLIC_WEBSITE_FAQS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to update FAQ category.");
    },
  });
}

export function useDeleteFaqCategoryMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteFaqCategory(id),
    onSuccess: () => {
      toast.success("FAQ category deleted.");
      qc.invalidateQueries({ queryKey: ADMIN_FAQ_CATEGORIES_KEY });
      qc.invalidateQueries({ queryKey: PUBLIC_FAQ_CATEGORIES_KEY });
      qc.invalidateQueries({ queryKey: ADMIN_WEBSITE_FAQS_KEY });
      qc.invalidateQueries({ queryKey: PUBLIC_WEBSITE_FAQS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to delete FAQ category.");
    },
  });
}

// ---------------------------------------------------------------------------
// Website FAQs Admin Hooks
// ---------------------------------------------------------------------------

export function useAdminWebsiteFaqsQuery(params: WebsiteFaqQueryParams = {}) {
  return useQuery({
    queryKey: [...ADMIN_WEBSITE_FAQS_KEY, "list", params],
    queryFn: () => getWebsiteFaqs(params),
    placeholderData: keepPreviousData,
  });
}

export function useWebsiteFaqAllLanguagesQuery(id: number | null) {
  return useQuery({
    queryKey: [...ADMIN_WEBSITE_FAQS_KEY, "translations", id],
    queryFn: () => (id !== null ? getWebsiteFaqAllLanguages(id) : null),
    enabled: id !== null,
  });
}

export function useCreateWebsiteFaqMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: WebsiteFaqUpsertPayload) =>
      createWebsiteFaq({
        ...payload,
        question: fillMissingLocales(payload.question),
        answer: fillMissingLocales(payload.answer),
      }),
    onSuccess: () => {
      toast.success("Website FAQ created.");
      qc.invalidateQueries({ queryKey: ADMIN_WEBSITE_FAQS_KEY });
      qc.invalidateQueries({ queryKey: PUBLIC_WEBSITE_FAQS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to create Website FAQ.");
    },
  });
}

export function useUpdateWebsiteFaqMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: WebsiteFaqUpsertPayload }) =>
      updateWebsiteFaq(id, {
        ...payload,
        question: fillMissingLocales(payload.question),
        answer: fillMissingLocales(payload.answer),
      }),
    onSuccess: () => {
      toast.success("Website FAQ updated.");
      qc.invalidateQueries({ queryKey: ADMIN_WEBSITE_FAQS_KEY });
      qc.invalidateQueries({ queryKey: PUBLIC_WEBSITE_FAQS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to update Website FAQ.");
    },
  });
}

export function useDeleteWebsiteFaqMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteWebsiteFaq(id),
    onSuccess: () => {
      toast.success("Website FAQ deleted.");
      qc.invalidateQueries({ queryKey: ADMIN_WEBSITE_FAQS_KEY });
      qc.invalidateQueries({ queryKey: PUBLIC_WEBSITE_FAQS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to delete Website FAQ.");
    },
  });
}

export function useDeleteWebsiteFaqImageMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteWebsiteFaqImage(id),
    onSuccess: () => {
      toast.success("FAQ image removed.");
      qc.invalidateQueries({ queryKey: ADMIN_WEBSITE_FAQS_KEY });
      qc.invalidateQueries({ queryKey: PUBLIC_WEBSITE_FAQS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to remove FAQ image.");
    },
  });
}

export function useReorderWebsiteFaqMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, newDisplayOrder }: { id: number; newDisplayOrder: number }) =>
      reorderWebsiteFaq(id, newDisplayOrder),
    onSuccess: () => {
      toast.success("FAQ order updated.");
      qc.invalidateQueries({ queryKey: ADMIN_WEBSITE_FAQS_KEY });
      qc.invalidateQueries({ queryKey: PUBLIC_WEBSITE_FAQS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to reorder FAQ.");
    },
  });
}
