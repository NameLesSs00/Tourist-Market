import apiClient from "./apiConfig";
import type {
  GenericImageItem,
  ImageType,
  PagedGenericImagesResult,
  ReorderGenericImagesRequest,
} from "@/models/genericImage";

function unwrap<T>(raw: unknown): T {
  const obj = raw as { data?: T };
  return obj && typeof obj === "object" && "data" in obj && obj.data !== undefined
    ? obj.data
    : (raw as T);
}

export async function getGenericImages(params?: {
  type?: ImageType;
  pageNumber?: number;
  pageSize?: number;
}): Promise<PagedGenericImagesResult> {
  const { data } = await apiClient.get("/GenericImages", { params });
  return unwrap<PagedGenericImagesResult>(data);
}

export async function getGenericImagesByType(
  type: ImageType
): Promise<GenericImageItem[]> {
  const { data } = await apiClient.get(`/GenericImages/by-type/${type}`);
  const resolved = unwrap<GenericImageItem[] | { items?: GenericImageItem[] }>(data);
  if (Array.isArray(resolved)) return resolved;
  if (resolved && Array.isArray(resolved.items)) return resolved.items;
  return [];
}

export async function uploadGenericImage(params: {
  file: File;
  type: ImageType;
  displayOrder: number;
}): Promise<GenericImageItem> {
  const form = new FormData();
  form.append("file", params.file);
  form.append("type", String(params.type));
  form.append("displayOrder", String(params.displayOrder));

  const { data } = await apiClient.post("/GenericImages", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return unwrap<GenericImageItem>(data);
}

export async function updateGenericImage(
  id: number,
  params: {
    file: File;
    type: ImageType;
    displayOrder: number;
  }
): Promise<GenericImageItem> {
  const form = new FormData();
  form.append("file", params.file);
  form.append("type", String(params.type));
  form.append("displayOrder", String(params.displayOrder));

  const { data } = await apiClient.put(`/GenericImages/${id}`, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return unwrap<GenericImageItem>(data);
}

export async function deleteGenericImage(id: number): Promise<void> {
  await apiClient.delete(`/GenericImages/${id}`);
}

export async function reorderGenericImages(
  payload: ReorderGenericImagesRequest
): Promise<void> {
  await apiClient.put("/GenericImages/reorder", payload);
}
