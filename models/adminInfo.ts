export enum InfoType {
  Adult = 1,
  Child = 2,
  Inf = 3,
}

export enum InfoModule {
  Excursion = 1,
  Transfer = 2,
}

export interface AdminInfoItem {
  id: number;
  type: InfoType;
  module: InfoModule;
  from: number;
  to: number;
  createdAt?: string;
  updatedAt?: string | null;
}

export interface PagedAdminInfoResult {
  items: AdminInfoItem[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface AdminInfoQueryParams {
  type?: InfoType;
  module?: InfoModule;
  pageNumber?: number;
  pageSize?: number;
}

export interface AdminInfoUpsertRequest {
  type: InfoType;
  module: InfoModule;
  from: number;
  to: number;
}
