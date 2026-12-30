import type { LocalizedText } from "./localization";

export interface FaqCategoryItem {
  id: number;
  name: string;
  createdAt?: string;
  updatedAt?: string | null;
}

export interface FaqCategoryPage {
  items: FaqCategoryItem[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface FaqCategoryQueryParams {
  language?: string;
  search?: string;
  pageNumber?: number;
  pageSize?: number;
}

export interface FaqCategoryUpsertRequest {
  name: LocalizedText;
}

export interface WebsiteFaqItem {
  id: number;
  question: string;
  answer: string;
  faqCategoryId: number;
  faqCategoryName?: string | null;
  displayOrder: number;
  imageUrl?: string | null;
  helpfulCount: number;
  createdAt?: string;
  updatedAt?: string | null;
}

export interface WebsiteFaqPage {
  items: WebsiteFaqItem[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface WebsiteFaqQueryParams {
  language?: string;
  faqCategoryId?: number;
  search?: string;
  pageNumber?: number;
  pageSize?: number;
}

export interface WebsiteFaqUpsertPayload {
  question: LocalizedText;
  answer: LocalizedText;
  faqCategoryId: number;
  imageFile?: File | null;
}

export interface WebsiteFaqHelpfulResponse {
  id: number;
  helpfulCount: number;
}

export interface WebsiteFaqReorderResponse {
  id: string;
  oldDisplayOrder: number;
  newDisplayOrder: number;
  swappedWithId: string | null;
  success: boolean;
}
