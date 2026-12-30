import apiClient from "./apiConfig";
import { LANGS, type LangCode, type LocalizedText } from "@/models/localization";
import type {
  PagedPrivateExcursionsResult,
  PrivateExcursionAllLanguagesDetail,
  PrivateExcursionDetail,
  PrivateExcursionListResponse,
  PrivateExcursionQueryParams,
  PrivateExcursionUpsertRequest,
} from "@/models/privateExcursion";

type PrivateExcursionRelationItem = {
  id: string;
  title: string;
  description?: string;
  heroImage?: string | null;
};

export async function getPrivateExcursions(
  params: PrivateExcursionQueryParams = {}
): Promise<PagedPrivateExcursionsResult> {
  const queryParams: Record<string, string | number | boolean> = {
    page: params.page ?? 1,
    pageSize: params.pageSize ?? 10,
    lang: params.lang || "en",
    currency: params.currency || "USD",
  };
  if (params.categoryId?.trim()) queryParams.categoryId = params.categoryId.trim();
  if (typeof params.isActive === "boolean") queryParams.isActive = params.isActive;
  const { data: response } = await apiClient.get<
    PrivateExcursionListResponse | { data: PrivateExcursionListResponse }
  >("/admin/excursions/private", { params: queryParams });
  const innerData = "data" in response ? response.data : response;
  return {
    success: true,
    isSuccess: true,
    message: null,
    data: innerData,
  };
}

export async function getClientPrivateExcursions(
  params: PrivateExcursionQueryParams = {}
): Promise<PrivateExcursionListResponse> {
  const queryParams: Record<string, string | number> = {
    page: params.page ?? 1,
    pageSize: params.pageSize ?? 10,
    lang: params.lang || "en",
    currency: params.currency || "USD",
  };
  if (params.categoryId?.trim()) queryParams.categoryId = params.categoryId.trim();
  const { data: response } = await apiClient.get<
    PrivateExcursionListResponse | { data: PrivateExcursionListResponse }
  >("/private-excursions", { params: queryParams });
  return "data" in response ? response.data : response;
}

export async function getPrivateExcursionById(
  id: string,
  lang: string = "en",
  currency: string = "USD"
): Promise<PrivateExcursionDetail> {
  const { data: response } = await apiClient.get<
    PrivateExcursionDetail | { data: PrivateExcursionDetail }
  >(`/private-excursions/${id}`, { params: { lang, currency } });
  return "data" in response ? response.data : response;
}

export async function getPrivateExcursionAttractions(
  id: string,
  lang: string = "en",
  currency: string = "USD"
): Promise<PrivateExcursionRelationItem[]> {
  const { data } = await apiClient.get<
    PrivateExcursionRelationItem[] | { data: PrivateExcursionRelationItem[] }
  >(`/private-excursions/${id}/attractions`, { params: { lang, currency } });
  return Array.isArray(data) ? data : data.data;
}

export async function assignPrivateExcursionAttractions(id: string, attractionIds: string[]): Promise<void> {
  await apiClient.post(`/private-excursions/${id}/attractions`, { attractionIds });
}

export async function removePrivateExcursionAttraction(id: string, attractionId: string): Promise<void> {
  await apiClient.delete(`/private-excursions/${id}/attractions/${attractionId}`);
}

export async function getPrivateExcursionServices(
  id: string,
  lang: string = "en",
  currency: string = "USD"
): Promise<PrivateExcursionRelationItem[]> {
  const { data } = await apiClient.get<
    PrivateExcursionRelationItem[] | { data: PrivateExcursionRelationItem[] }
  >(`/private-excursions/${id}/services`, { params: { lang, currency } });
  return Array.isArray(data) ? data : data.data;
}

export async function assignPrivateExcursionServices(id: string, serviceIds: string[]): Promise<void> {
  await apiClient.post(`/private-excursions/${id}/services`, { serviceIds });
}

export async function removePrivateExcursionService(id: string, serviceId: string): Promise<void> {
  await apiClient.delete(`/private-excursions/${id}/services/${serviceId}`);
}

export async function getPrivateExcursionAllLanguages(id: string): Promise<PrivateExcursionAllLanguagesDetail> {
  const [localizedResults, rawAttractions, rawServices] = await Promise.all([
    Promise.allSettled(
      LANGS.map(async (lang: LangCode) => {
        const item = await getPrivateExcursionById(id, lang, "USD");
        return { lang, item };
      })
    ),
    getPrivateExcursionAttractions(id).catch(() => []),
    getPrivateExcursionServices(id).catch(() => []),
  ]);

  const title: LocalizedText = { en: "", ru: "", de: "", fr: "" };
  const subtitle: LocalizedText = { en: "", ru: "", de: "", fr: "" };
  const excursionType: LocalizedText = { en: "", ru: "", de: "", fr: "" };
  const shortDescription: LocalizedText = { en: "", ru: "", de: "", fr: "" };
  const fullProgram: LocalizedText = { en: "", ru: "", de: "", fr: "" };
  let baseItem: PrivateExcursionDetail | null = null;

  for (const res of localizedResults) {
    if (res.status === "fulfilled") {
      const { lang, item } = res.value;
      if (!baseItem || lang === "en") baseItem = item;
      if (item.title) title[lang] = item.title;
      if (item.subtitle) subtitle[lang] = item.subtitle;
      if (item.excursionType) excursionType[lang] = item.excursionType;
      if (item.shortDescription) shortDescription[lang] = item.shortDescription;
      if (item.fullProgram) fullProgram[lang] = item.fullProgram;
    }
  }

  const assignedAttractions = (
    rawAttractions && rawAttractions.length > 0
      ? rawAttractions
      : Array.isArray(baseItem?.attractions)
      ? baseItem.attractions
      : []
  ).map((a) => ({
    id: a.id,
    title: a.title || "",
  }));
  const assignedServices = (
    rawServices && rawServices.length > 0
      ? rawServices
      : Array.isArray(baseItem?.services)
      ? baseItem.services
      : []
  ).map((s) => ({
    id: s.id,
    title: s.title || "",
  }));

  const categoryId =
    baseItem?.category?.id ||
    baseItem?.categoryId ||
    baseItem?.categorySlug ||
    "";

  return {
    id,
    slug: baseItem?.slug ?? "",
    categoryId,
    stars: baseItem?.stars ?? "5",
    maxAttractions: baseItem?.maxAttractions ?? 3,
    durationHours: baseItem?.durationHours ?? 5,
    videoUrl: baseItem?.videoUrl ?? "",
    isFeatured: baseItem?.isFeatured ?? false,
    isActive: baseItem?.isActive,
    title,
    subtitle,
    excursionType,
    shortDescription,
    fullProgram,
    assignedAttractions,
    assignedServices,
  };
}

function toTranslationInput(val: unknown): { en: string; ru: string; de: string; fr: string } {
  if (val && typeof val === "object") {
    const obj = val as Record<string, unknown>;
    return {
      en: String(obj.en ?? ""),
      ru: String(obj.ru ?? ""),
      de: String(obj.de ?? ""),
      fr: String(obj.fr ?? ""),
    };
  }
  const str = String(val ?? "");
  return { en: str, ru: str, de: str, fr: str };
}

export async function createPrivateExcursion(
  body: PrivateExcursionUpsertRequest,
  lang: string = "en"
): Promise<{ success: boolean; data: PrivateExcursionDetail }> {
  const payload = {
    ...body,
    maxAttractions: 99,
    excursionType: toTranslationInput(body.excursionType),
    title: toTranslationInput(body.title),
    subtitle: toTranslationInput(body.subtitle),
    shortDescription: toTranslationInput(body.shortDescription),
    fullProgram: toTranslationInput(body.fullProgram),
  };
  const { data } = await apiClient.post<
    { success: boolean; data: PrivateExcursionDetail } | PrivateExcursionDetail
  >("/private-excursions", payload, { params: { lang } });
  return "data" in data ? data : { success: true, data };
}

export async function updatePrivateExcursion(
  id: string,
  body: PrivateExcursionUpsertRequest,
  lang: string = "en"
): Promise<{ success: boolean; data: PrivateExcursionDetail }> {
  const payload = {
    ...body,
    maxAttractions: 99,
    excursionType: toTranslationInput(body.excursionType),
    title: toTranslationInput(body.title),
    subtitle: toTranslationInput(body.subtitle),
    shortDescription: toTranslationInput(body.shortDescription),
    fullProgram: toTranslationInput(body.fullProgram),
  };
  const { data } = await apiClient.put<
    { success: boolean; data: PrivateExcursionDetail } | PrivateExcursionDetail
  >(`/private-excursions/${id}`, payload, { params: { lang } });
  return "data" in data ? data : { success: true, data };
}

export async function deletePrivateExcursion(id: string): Promise<void> {
  await apiClient.delete(`/private-excursions/${id}`);
}
