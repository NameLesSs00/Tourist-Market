import type { LocalizedText } from "./localization";

export interface BannerImageItem {
  id: number;
  bannerId: number;
  imageUrl: string;
  displayOrder: number;
}

export interface BannerItem {
  id: number;
  name: string;
  description: string;
  duration: number;
  isActive: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string | null;
  images: BannerImageItem[];
}

export interface BannerPage {
  items: BannerItem[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface BannerResponseEnvelope<T> {
  success: boolean;
  isSuccess: boolean;
  message: string | null;
  data: T;
  errors: string[] | null;
}

export interface BannerQueryParams {
  language?: string;
  isActive?: boolean;
  search?: string;
  pageNumber?: number;
  pageSize?: number;
}

export interface BannerCreateRequest {
  name: LocalizedText;
  description: LocalizedText;
  duration: number;
  displayOrder: number;
}

export interface BannerUpdateRequest {
  name: LocalizedText;
  description: LocalizedText;
  duration: number;
}

export interface BannerReorderResponse {
  id: string;
  oldDisplayOrder: number;
  newDisplayOrder: number;
  swappedWithId: string | null;
  success: boolean;
}
