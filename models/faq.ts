// FAQ data contracts matching the backend `GET /api/faqs` response shape.
// The backend `id` field is intentionally omitted: the UI never surfaces it.

export type FaqEntityType = "Website" | "Transfer" | "SubService" | "Product";

/** A single question/answer pair. */
export interface FaqItem {
  id?: string;
  entityType?: FaqEntityType | string;
  entityId?: string | null;
  question: string;
  answer: string;
  isActive?: boolean;
  displayOrder: number;
}

/** Paged envelope returned by the backend. */
export interface FaqPage {
  items: FaqItem[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

/** Full backend envelope: `{ success, isSuccess, message, data, errors }`. */
export interface FaqResponse {
  success: boolean;
  isSuccess: boolean;
  message: string | null;
  data: FaqPage;
  errors: unknown | null;
}

/** Supported query string parameters. */
export interface FaqQueryParams {
  language?: string;
  entityType?: FaqEntityType | string;
  entityId?: string;
  isActive?: boolean;
  search?: string;
  pageNumber?: number;
  pageSize?: number;
}

import type { LocalizedText } from "./localization";

// ---------------------------------------------------------------------------
// Admin contracts
// ---------------------------------------------------------------------------

/**
 * FAQ as returned by admin endpoints. `id` is kept for edit/delete calls
 * but must never be rendered in the UI.
 */
export interface AdminFaq {
  id: string;
  entityType?: FaqEntityType | string;
  entityId?: string | null;
  question: string;
  answer: string;
  isActive?: boolean;
  displayOrder: number;
}

export interface AdminFaqPage {
  items: AdminFaq[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

/** Body for `POST /faqs` and `PUT /faqs/{id}`. */
export interface FaqUpsertRequest {
  entityType?: FaqEntityType | string;
  entityId?: string | null;
  question: LocalizedText;
  answer: LocalizedText;
  isActive?: boolean;
  displayOrder: number;
}
