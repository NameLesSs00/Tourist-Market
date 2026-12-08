export enum ImageType {
  Hero = 1,
  Transfer = 2,
  PrivateExcursion = 3,
  GroupExcursion = 4,
  Product = 5,
  SubService = 6,
}

export interface GenericImageItem {
  id: number;
  url: string;
  type: ImageType;
  displayOrder: number;
}

export interface PagedGenericImagesResult {
  items: GenericImageItem[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface ReorderGenericImageItem {
  id: number;
  displayOrder: number;
}

export interface ReorderGenericImagesRequest {
  type: ImageType;
  items: ReorderGenericImageItem[];
}
