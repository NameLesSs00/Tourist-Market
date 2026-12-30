import type { LocalizedText } from "./localization";

export interface NewsItem {
  id: number;
  description: string;
  displayOrder: number;
  createdAt: string;
  updatedAt: string | null;
}

export interface NewsPage {
  items: NewsItem[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface NewsResponseEnvelope<T> {
  success: boolean;
  isSuccess: boolean;
  message: string | null;
  data: T;
  errors: unknown | null;
}

export interface NewsQueryParams {
  language?: string;
  search?: string;
  pageNumber?: number;
  pageSize?: number;
}

export interface NewsCreateRequest {
  description: LocalizedText;
  displayOrder: number;
}

export interface NewsUpdateRequest {
  description: LocalizedText;
}

export interface NewsReorderResponse {
  id: string;
  oldDisplayOrder: number;
  newDisplayOrder: number;
  swappedWithId: string | null;
  success: boolean;
}
