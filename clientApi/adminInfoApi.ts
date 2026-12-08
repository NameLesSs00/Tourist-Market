import apiClient from "./apiConfig";
import type {
  AdminInfoItem,
  AdminInfoQueryParams,
  AdminInfoUpsertRequest,
  InfoModule,
  PagedAdminInfoResult,
} from "@/models/adminInfo";

function unwrap<T>(raw: unknown): T {
  const obj = raw as { data?: T };
  return obj && typeof obj === "object" && "data" in obj && obj.data !== undefined
    ? obj.data
    : (raw as T);
}

export async function getAdminInfos(
  params: AdminInfoQueryParams = {}
): Promise<PagedAdminInfoResult> {
  const { data } = await apiClient.get("/admin/info", { params });
  return unwrap<PagedAdminInfoResult>(data);
}

export async function getAdminInfoByModule(
  module: InfoModule
): Promise<AdminInfoItem[]> {
  const { data } = await apiClient.get(`/admin/info/by-module/${module}`);
  const resolved = unwrap<AdminInfoItem[] | { items?: AdminInfoItem[] }>(data);
  if (Array.isArray(resolved)) return resolved;
  if (resolved && Array.isArray(resolved.items)) return resolved.items;
  return [];
}

export async function getAdminInfoById(id: number): Promise<AdminInfoItem> {
  const { data } = await apiClient.get(`/admin/info/${id}`);
  return unwrap<AdminInfoItem>(data);
}

export async function createAdminInfo(
  payload: AdminInfoUpsertRequest
): Promise<AdminInfoItem> {
  const { data } = await apiClient.post("/admin/info", payload);
  return unwrap<AdminInfoItem>(data);
}

export async function updateAdminInfo(
  id: number,
  payload: AdminInfoUpsertRequest
): Promise<AdminInfoItem> {
  const { data } = await apiClient.put(`/admin/info/${id}`, payload);
  return unwrap<AdminInfoItem>(data);
}

export async function deleteAdminInfo(id: number): Promise<void> {
  await apiClient.delete(`/admin/info/${id}`);
}
