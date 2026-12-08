import { ImageType } from "./genericImage";
import type { LocalizedText } from "./localization";

export interface SiteSettingItem {
  id: number;
  key: string;
  value: string;
}

export interface PagedSiteSettingsResult {
  items: SiteSettingItem[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface UpsertSiteSettingRequest {
  key: string;
  value: string;
}

export interface PageContentSettingValue {
  tagline?: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface SitePageTabConfig {
  id: string;
  label: string;
  shortDesc: string;
  imageType: ImageType;
  settingKey: string;
  allowMultipleImages: boolean;
  hasTagline: boolean;
}

export const SITE_PAGE_CONFIGS: SitePageTabConfig[] = [
  {
    id: "hero",
    label: "Home Hero",
    shortDesc: "Main homepage slideshow images & hero copy",
    imageType: ImageType.Hero,
    settingKey: "page_content_hero",
    allowMultipleImages: true,
    hasTagline: true,
  },
  {
    id: "product",
    label: "Products",
    shortDesc: "Hotel Deliveries / Products slideshow & hero copy",
    imageType: ImageType.Product,
    settingKey: "page_content_product",
    allowMultipleImages: true,
    hasTagline: true,
  },
  {
    id: "private-excursion",
    label: "Private Excursions",
    shortDesc: "Private Excursions single hero image & copy",
    imageType: ImageType.PrivateExcursion,
    settingKey: "page_content_private_excursion",
    allowMultipleImages: false,
    hasTagline: true,
  },
  {
    id: "group-excursion",
    label: "Group Excursions",
    shortDesc: "Group Excursions single hero image & copy",
    imageType: ImageType.GroupExcursion,
    settingKey: "page_content_group_excursion",
    allowMultipleImages: false,
    hasTagline: true,
  },
  {
    id: "transfer",
    label: "Transfer",
    shortDesc: "Transfer single hero image & copy",
    imageType: ImageType.Transfer,
    settingKey: "page_content_transfer",
    allowMultipleImages: false,
    hasTagline: true,
  },
];
