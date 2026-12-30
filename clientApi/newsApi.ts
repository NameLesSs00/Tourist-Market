import apiClient from "./apiConfig";
import { LANGS, type LocalizedText } from "@/models/localization";
import type {
  NewsCreateRequest,
  NewsItem,
  NewsPage,
  NewsQueryParams,
  NewsReorderResponse,
  NewsResponseEnvelope,
  NewsUpdateRequest,
} from "@/models/news";

export async function getNews(params: NewsQueryParams = {}): Promise<NewsPage> {
  const { data } = await apiClient.get<NewsResponseEnvelope<NewsPage> | NewsPage>(
    "/v1/news",
    {
      params: {
        language: params.language || "en",
        search: params.search?.trim() || undefined,
        pageNumber: params.pageNumber ?? 1,
        pageSize: params.pageSize ?? 20,
      },
    }
  );

  if (data && "data" in data && data.data) {
    return data.data;
  }
  return data as NewsPage;
}

export async function getNewsById(
  id: number,
  language: string = "en"
): Promise<NewsItem | null> {
  const { data } = await apiClient.get<NewsResponseEnvelope<NewsItem> | NewsItem>(
    `/v1/news/${id}`,
    { params: { language } }
  );

  if (!data) return null;
  return "data" in data ? data.data : data;
}

export async function getNewsAllLanguages(
  id: number
): Promise<{ displayOrder: number; description: LocalizedText }> {
  const responses = await Promise.all(
    LANGS.map((lang) => getNewsById(id, lang).catch(() => null))
  );

  const description: LocalizedText = { en: "", ru: "", de: "", fr: "" };
  let displayOrder = 1;

  LANGS.forEach((lang, index) => {
    const item = responses[index];
    if (item) {
      description[lang] = item.description || "";
      displayOrder = item.displayOrder ?? displayOrder;
    }
  });

  return { displayOrder, description };
}

export async function createNews(body: NewsCreateRequest): Promise<NewsItem> {
  const { data } = await apiClient.post<NewsResponseEnvelope<NewsItem> | NewsItem>(
    "/v1/news",
    body
  );
  return "data" in data ? data.data : data;
}

export async function updateNews(
  id: number,
  body: NewsUpdateRequest
): Promise<NewsItem> {
  const { data } = await apiClient.put<NewsResponseEnvelope<NewsItem> | NewsItem>(
    `/v1/news/${id}`,
    body
  );
  return "data" in data ? data.data : data;
}

export async function deleteNews(id: number): Promise<void> {
  await apiClient.delete(`/v1/news/${id}`);
}

export async function reorderNews(
  id: number,
  newDisplayOrder: number
): Promise<NewsReorderResponse> {
  const { data } = await apiClient.patch<NewsReorderResponse>(
    `/v1/news/${id}/reorder`,
    { newDisplayOrder }
  );
  return data;
}
