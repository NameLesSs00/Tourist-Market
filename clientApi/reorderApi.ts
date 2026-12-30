import apiClient from "./apiConfig";

export interface SwapReorderResponse {
  id: string;
  oldDisplayOrder: number;
  newDisplayOrder: number;
  swappedWithId: string | null;
  success: boolean;
}

export interface BulkReorderItem {
  id: string;
  displayOrder: number;
}

export async function reorderGroupExcursion(
  id: string,
  newDisplayOrder: number
): Promise<SwapReorderResponse> {
  const { data } = await apiClient.patch<SwapReorderResponse>(
    `/admin/excursions/group/${id}/reorder`,
    { newDisplayOrder }
  );
  return data;
}

export async function reorderPrivateExcursion(
  id: string,
  newDisplayOrder: number
): Promise<SwapReorderResponse> {
  const { data } = await apiClient.patch<SwapReorderResponse>(
    `/admin/excursions/private/${id}/reorder`,
    { newDisplayOrder }
  );
  return data;
}

export async function reorderProduct(
  id: string,
  newDisplayOrder: number
): Promise<SwapReorderResponse> {
  const { data } = await apiClient.patch<SwapReorderResponse>(
    `/products/${id}/reorder`,
    { newDisplayOrder }
  );
  return data;
}

export async function reorderProductCategories(
  items: BulkReorderItem[]
): Promise<void> {
  await apiClient.put("/Productcategories/reorder", items);
}

export async function reorderProductSubcategory(
  id: string,
  newDisplayOrder: number
): Promise<SwapReorderResponse> {
  const { data } = await apiClient.patch<SwapReorderResponse>(
    `/v1/sub-categories/${id}/reorder`,
    { newDisplayOrder }
  );
  return data;
}

export async function reorderSiteService(
  id: string,
  newDisplayOrder: number
): Promise<SwapReorderResponse> {
  const { data } = await apiClient.patch<SwapReorderResponse>(
    `/services/services/${id}/reorder`,
    { newDisplayOrder }
  );
  return data;
}

export async function reorderSubService(
  id: string,
  newDisplayOrder: number
): Promise<SwapReorderResponse> {
  const { data } = await apiClient.patch<SwapReorderResponse>(
    `/services/subservices/${id}/reorder`,
    { newDisplayOrder }
  );
  return data;
}
