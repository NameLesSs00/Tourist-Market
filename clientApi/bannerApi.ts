import apiClient from "./apiConfig";
import { LANGS, type LocalizedText } from "@/models/localization";
import type {
  BannerCreateRequest,
  BannerImageItem,
  BannerItem,
  BannerPage,
  BannerQueryParams,
  BannerReorderResponse,
  BannerResponseEnvelope,
  BannerUpdateRequest,
} from "@/models/banner";
import { getBackendImageUrl } from "@/shared/utils/imageUrl";

function normalizeBannerImages(images?: BannerImageItem[]): BannerImageItem[] {
  return (images || [])
    .map((img) => ({
      ...img,
      imageUrl: getBackendImageUrl(img.imageUrl) || img.imageUrl,
    }))
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
}

function normalizeBanner(banner: BannerItem): BannerItem {
  return {
    ...banner,
    images: normalizeBannerImages(banner.images),
  };
}

export async function getBanners(
  params: BannerQueryParams = {}
): Promise<BannerPage> {
  const { data } = await apiClient.get<
    BannerResponseEnvelope<BannerPage> | BannerPage
  >("/v1/banners", {
    params: {
      language: params.language || "en",
      isActive:
        typeof params.isActive === "boolean" ? params.isActive : undefined,
      search: params.search?.trim() || undefined,
      pageNumber: params.pageNumber ?? 1,
      pageSize: params.pageSize ?? 20,
    },
  });

  const page =
    data && "data" in data && data.data ? data.data : (data as BannerPage);

  return {
    ...page,
    items: (page?.items || []).map(normalizeBanner),
  };
}

export async function getBannerById(
  id: number,
  language: string = "en"
): Promise<BannerItem | null> {
  const { data } = await apiClient.get<
    BannerResponseEnvelope<BannerItem> | BannerItem
  >(`/v1/banners/${id}`, { params: { language } });

  if (!data) return null;
  const item = "data" in data ? data.data : data;
  return item ? normalizeBanner(item) : null;
}

export async function getBannerAllLanguages(id: number): Promise<{
  name: LocalizedText;
  description: LocalizedText;
  duration: number;
  displayOrder: number;
}> {
  const responses = await Promise.all(
    LANGS.map((lang) => getBannerById(id, lang).catch(() => null))
  );

  const name: LocalizedText = { en: "", ru: "", de: "", fr: "" };
  const description: LocalizedText = { en: "", ru: "", de: "", fr: "" };
  let duration = 5;
  let displayOrder = 1;

  LANGS.forEach((lang, index) => {
    const item = responses[index];
    if (item) {
      name[lang] = item.name || "";
      description[lang] = item.description || "";
      duration = item.duration ?? duration;
      displayOrder = item.displayOrder ?? displayOrder;
    }
  });

  return { name, description, duration, displayOrder };
}

export async function createBanner(
  body: BannerCreateRequest
): Promise<BannerItem> {
  const { data } = await apiClient.post<
    BannerResponseEnvelope<BannerItem> | BannerItem
  >("/v1/banners", body);
  const item = "data" in data ? data.data : data;
  return normalizeBanner(item);
}

export async function updateBanner(
  id: number,
  body: BannerUpdateRequest
): Promise<BannerItem> {
  const { data } = await apiClient.put<
    BannerResponseEnvelope<BannerItem> | BannerItem
  >(`/v1/banners/${id}`, body);
  const item = "data" in data ? data.data : data;
  return normalizeBanner(item);
}

export async function deleteBanner(id: number): Promise<void> {
  await apiClient.delete(`/v1/banners/${id}`);
}

export async function activateBanner(id: number): Promise<BannerItem> {
  const { data } = await apiClient.patch<
    BannerResponseEnvelope<BannerItem> | BannerItem
  >(`/v1/banners/${id}/activate`);
  const item = "data" in data ? data.data : data;
  return normalizeBanner(item);
}

export async function deactivateBanner(id: number): Promise<BannerItem> {
  const { data } = await apiClient.patch<
    BannerResponseEnvelope<BannerItem> | BannerItem
  >(`/v1/banners/${id}/deactivate`);
  const item = "data" in data ? data.data : data;
  return normalizeBanner(item);
}

export async function reorderBanner(
  id: number,
  newDisplayOrder: number
): Promise<BannerReorderResponse> {
  const { data } = await apiClient.patch<BannerReorderResponse>(
    `/v1/banners/${id}/reorder`,
    { newDisplayOrder }
  );
  return data;
}

export async function uploadBannerImages(
  id: number,
  files: File[]
): Promise<BannerImageItem[]> {
  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));

  const { data } = await apiClient.post<
    BannerResponseEnvelope<BannerImageItem[]> | BannerImageItem[]
  >(`/v1/banners/${id}/images`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  const list = "data" in data ? data.data : data;
  return normalizeBannerImages(Array.isArray(list) ? list : []);
}

export async function deleteBannerImage(
  bannerId: number,
  imageId: number
): Promise<void> {
  await apiClient.delete(`/v1/banners/${bannerId}/images/${imageId}`);
}

export async function reorderBannerImage(
  bannerId: number,
  imageId: number,
  newDisplayOrder: number
): Promise<BannerReorderResponse> {
  const { data } = await apiClient.patch<BannerReorderResponse>(
    `/v1/banners/${bannerId}/images/${imageId}/reorder`,
    { newDisplayOrder }
  );
  return data;
}
