import apiClient from "./apiConfig";
import type {
  CreateDeliveryProductRequest,
  DeliveryProductItem,
  DeliveryProductQueryParams,
  PagedDeliveryProductsResult,
  UpdateDeliveryProductRequest,
} from "@/models/deliveryProduct";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isPagedDeliveryProductsResult(
  value: unknown
): value is PagedDeliveryProductsResult {
  return (
    isRecord(value) &&
    Array.isArray(value.items) &&
    typeof value.pageNumber === "number" &&
    typeof value.pageSize === "number" &&
    typeof value.totalCount === "number" &&
    typeof value.totalPages === "number" &&
    typeof value.hasPreviousPage === "boolean" &&
    typeof value.hasNextPage === "boolean"
  );
}

function isDeliveryProductItem(value: unknown): value is DeliveryProductItem {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    typeof value.area === "string" &&
    typeof value.priceUsd === "number" &&
    typeof value.isActive === "boolean" &&
    typeof value.createdAt === "string"
  );
}

function unwrapDeliveryProduct<T>(
  response: unknown,
  isExpected: (value: unknown) => value is T,
  message: string
): T {
  const payload =
    isRecord(response) && "data" in response ? response.data : response;
  if (isExpected(payload)) return payload;
  throw new Error(message);
}

export async function getDeliveryProducts(
  params: DeliveryProductQueryParams = {}
): Promise<PagedDeliveryProductsResult> {
  const queryParams: Record<string, string | number | boolean> = {};

  if (params.isActive !== undefined && params.isActive !== null) {
    queryParams.isActive = params.isActive;
  }
  if (params.currency?.trim()) {
    queryParams.currency = params.currency.trim();
  }
  if (params.language?.trim()) {
    queryParams.language = params.language.trim();
  }
  queryParams.pageNumber = params.pageNumber ?? 1;
  queryParams.pageSize = params.pageSize ?? 20;

  const { data } = await apiClient.get<unknown>("/delivery-products", {
    params: queryParams,
  });

  return unwrapDeliveryProduct(
    data,
    isPagedDeliveryProductsResult,
    "The delivery products endpoint returned an invalid list response."
  );
}

export async function getDeliveryProductById(
  id: number,
  language?: string
): Promise<DeliveryProductItem> {
  const params: Record<string, string> = {};
  if (language?.trim()) {
    params.language = language.trim();
  }

  const { data } = await apiClient.get<unknown>(`/delivery-products/${id}`, {
    params,
  });

  return unwrapDeliveryProduct(
    data,
    isDeliveryProductItem,
    `The delivery product endpoint returned an invalid response for product ${id}.`
  );
}

export async function createDeliveryProduct(
  payload: CreateDeliveryProductRequest
): Promise<DeliveryProductItem> {
  const { data } = await apiClient.post<unknown>("/delivery-products", payload);
  return unwrapDeliveryProduct(
    data,
    isDeliveryProductItem,
    "The create delivery product endpoint returned an invalid response."
  );
}

export async function updateDeliveryProduct(
  id: number,
  payload: UpdateDeliveryProductRequest
): Promise<DeliveryProductItem> {
  const { data } = await apiClient.put<unknown>(`/delivery-products/${id}`, payload);
  return unwrapDeliveryProduct(
    data,
    isDeliveryProductItem,
    `The update delivery product endpoint returned an invalid response for product ${id}.`
  );
}

export async function deleteDeliveryProduct(id: number): Promise<void> {
  await apiClient.delete(`/delivery-products/${id}`);
}

