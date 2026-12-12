import apiClient from "./apiConfig";
import type {
  PagedSiteSettingsResult,
  SiteSettingItem,
  UpsertSiteSettingRequest,
} from "@/models/siteSetting";

function unwrap<T>(raw: unknown): T {
  const obj = raw as { data?: T };
  return obj && typeof obj === "object" && "data" in obj && obj.data !== undefined
    ? obj.data
    : (raw as T);
}

export async function getSiteSettings(params?: {
  search?: string;
  pageNumber?: number;
  pageSize?: number;
}): Promise<PagedSiteSettingsResult> {
  const { data } = await apiClient.get("/Settings", { params });
  return unwrap<PagedSiteSettingsResult>(data);
}

export async function getAllSiteSettings(): Promise<SiteSettingItem[]> {
  const firstPage = await getSiteSettings({ pageNumber: 1, pageSize: 100 });
  const remainingPages = await Promise.all(
    Array.from({ length: Math.max(0, firstPage.totalPages - 1) }, (_, index) =>
      getSiteSettings({ pageNumber: index + 2, pageSize: 100 })
    )
  );
  return [
    ...firstPage.items,
    ...remainingPages.flatMap((page) => page.items),
  ];
}

export async function getSiteSettingByKey(
  key: string
): Promise<SiteSettingItem | null> {
  try {
    const { data } = await apiClient.get(`/Settings/by-key/${encodeURIComponent(key)}`);
    return unwrap<SiteSettingItem>(data);
  } catch (err: unknown) {
    const status = (err as { response?: { status?: number } })?.response?.status;
    if (status === 404) return null;
    throw err;
  }
}

export async function createSiteSetting(
  payload: UpsertSiteSettingRequest
): Promise<SiteSettingItem> {
  const { data } = await apiClient.post("/Settings", payload);
  return unwrap<SiteSettingItem>(data);
}

export async function updateSiteSetting(
  id: number,
  payload: UpsertSiteSettingRequest
): Promise<SiteSettingItem> {
  const { data } = await apiClient.put(`/Settings/${id}`, payload);
  return unwrap<SiteSettingItem>(data);
}

export async function deleteSiteSetting(id: number): Promise<void> {
  await apiClient.delete(`/Settings/${id}`);
}
