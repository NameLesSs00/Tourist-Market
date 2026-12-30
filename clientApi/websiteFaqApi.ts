import apiClient from "./apiConfig";
import { LANGS, type LocalizedText } from "@/models/localization";
import type {
  FaqCategoryItem,
  FaqCategoryPage,
  FaqCategoryQueryParams,
  FaqCategoryUpsertRequest,
  WebsiteFaqHelpfulResponse,
  WebsiteFaqItem,
  WebsiteFaqPage,
  WebsiteFaqQueryParams,
  WebsiteFaqReorderResponse,
  WebsiteFaqUpsertPayload,
} from "@/models/websiteFaq";
import { getBackendImageUrl } from "@/shared/utils/imageUrl";

function unwrap<T>(raw: unknown): T {
  const obj = raw as { data?: T };
  return obj && typeof obj === "object" && "data" in obj && obj.data !== undefined
    ? obj.data
    : (raw as T);
}

function normalizeWebsiteFaq(item: WebsiteFaqItem): WebsiteFaqItem {
  return {
    ...item,
    imageUrl: item.imageUrl ? getBackendImageUrl(item.imageUrl) || item.imageUrl : null,
  };
}

function buildWebsiteFaqFormData(payload: WebsiteFaqUpsertPayload): FormData {
  const form = new FormData();
  form.append("Question.En", payload.question.en);
  form.append("Question.Ru", payload.question.ru);
  form.append("Question.De", payload.question.de);
  form.append("Question.Fr", payload.question.fr);
  form.append("Answer.En", payload.answer.en);
  form.append("Answer.Ru", payload.answer.ru);
  form.append("Answer.De", payload.answer.de);
  form.append("Answer.Fr", payload.answer.fr);
  form.append("FaqCategoryId", String(payload.faqCategoryId));
  if (payload.imageFile) {
    form.append("image", payload.imageFile);
  }
  return form;
}

// ---------------------------------------------------------------------------
// FAQ Categories (/api/faq-categories)
// ---------------------------------------------------------------------------

export async function getFaqCategories(
  params: FaqCategoryQueryParams = {}
): Promise<FaqCategoryPage> {
  const { data } = await apiClient.get("/faq-categories", {
    params: {
      language: params.language || "en",
      search: params.search?.trim() || undefined,
      pageNumber: params.pageNumber ?? 1,
      pageSize: params.pageSize ?? 50,
    },
  });
  return unwrap<FaqCategoryPage>(data);
}

export async function getFaqCategoryById(
  id: number,
  language: string = "en"
): Promise<FaqCategoryItem | null> {
  const { data } = await apiClient.get(`/faq-categories/${id}`, {
    params: { language },
  });
  return unwrap<FaqCategoryItem | null>(data);
}

export async function getFaqCategoryAllLanguages(
  id: number
): Promise<LocalizedText> {
  const responses = await Promise.all(
    LANGS.map((lang) => getFaqCategoryById(id, lang).catch(() => null))
  );
  const name: LocalizedText = { en: "", ru: "", de: "", fr: "" };
  LANGS.forEach((lang, idx) => {
    if (responses[idx]?.name) {
      name[lang] = responses[idx]!.name;
    }
  });
  return name;
}

export async function createFaqCategory(
  body: FaqCategoryUpsertRequest
): Promise<FaqCategoryItem> {
  const { data } = await apiClient.post("/faq-categories", body);
  return unwrap<FaqCategoryItem>(data);
}

export async function updateFaqCategory(
  id: number,
  body: FaqCategoryUpsertRequest
): Promise<FaqCategoryItem> {
  const { data } = await apiClient.put(`/faq-categories/${id}`, body);
  return unwrap<FaqCategoryItem>(data);
}

export async function deleteFaqCategory(id: number): Promise<void> {
  await apiClient.delete(`/faq-categories/${id}`);
}

// ---------------------------------------------------------------------------
// Website FAQs (/api/faqs/website)
// ---------------------------------------------------------------------------

export async function getWebsiteFaqs(
  params: WebsiteFaqQueryParams = {}
): Promise<WebsiteFaqPage> {
  const { data } = await apiClient.get("/faqs/website", {
    params: {
      language: params.language || "en",
      faqCategoryId: params.faqCategoryId ?? undefined,
      search: params.search?.trim() || undefined,
      pageNumber: params.pageNumber ?? 1,
      pageSize: params.pageSize ?? 50,
    },
  });
  const page = unwrap<WebsiteFaqPage>(data);
  return {
    ...page,
    items: (page?.items || []).map(normalizeWebsiteFaq),
  };
}

export async function getWebsiteFaqById(
  id: number,
  language: string = "en"
): Promise<WebsiteFaqItem | null> {
  const { data } = await apiClient.get(`/faqs/website/${id}`, {
    params: { language },
  });
  const item = unwrap<WebsiteFaqItem | null>(data);
  return item ? normalizeWebsiteFaq(item) : null;
}

export async function getWebsiteFaqAllLanguages(id: number): Promise<{
  question: LocalizedText;
  answer: LocalizedText;
  faqCategoryId: number;
  imageUrl: string | null;
}> {
  const responses = await Promise.all(
    LANGS.map((lang) => getWebsiteFaqById(id, lang).catch(() => null))
  );

  const question: LocalizedText = { en: "", ru: "", de: "", fr: "" };
  const answer: LocalizedText = { en: "", ru: "", de: "", fr: "" };
  let faqCategoryId = 0;
  let imageUrl: string | null = null;

  LANGS.forEach((lang, idx) => {
    const item = responses[idx];
    if (item) {
      question[lang] = item.question || "";
      answer[lang] = item.answer || "";
      if (item.faqCategoryId) faqCategoryId = item.faqCategoryId;
      if (item.imageUrl) imageUrl = item.imageUrl;
    }
  });

  return { question, answer, faqCategoryId, imageUrl };
}

export async function createWebsiteFaq(
  payload: WebsiteFaqUpsertPayload
): Promise<WebsiteFaqItem> {
  const form = buildWebsiteFaqFormData(payload);
  const { data } = await apiClient.post("/faqs/website", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalizeWebsiteFaq(unwrap<WebsiteFaqItem>(data));
}

export async function updateWebsiteFaq(
  id: number,
  payload: WebsiteFaqUpsertPayload
): Promise<WebsiteFaqItem> {
  const form = buildWebsiteFaqFormData(payload);
  const { data } = await apiClient.put(`/faqs/website/${id}`, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalizeWebsiteFaq(unwrap<WebsiteFaqItem>(data));
}

export async function deleteWebsiteFaq(id: number): Promise<void> {
  await apiClient.delete(`/faqs/website/${id}`);
}

export async function deleteWebsiteFaqImage(id: number): Promise<void> {
  await apiClient.delete(`/faqs/website/${id}/image`);
}

export async function markWebsiteFaqHelpful(
  id: number
): Promise<WebsiteFaqHelpfulResponse> {
  const { data } = await apiClient.post(`/faqs/website/${id}/helpful`);
  return unwrap<WebsiteFaqHelpfulResponse>(data);
}

export async function reorderWebsiteFaq(
  id: number,
  newDisplayOrder: number
): Promise<WebsiteFaqReorderResponse> {
  const { data } = await apiClient.patch(`/faqs/website/${id}/reorder`, {
    newDisplayOrder,
  });
  return unwrap<WebsiteFaqReorderResponse>(data);
}
