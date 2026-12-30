import type { IconType } from "react-icons";
import {
  FiBookOpen,
  FiBriefcase,
  FiCalendar,
  FiCompass,
  FiFileText,
  FiGrid,
  FiHelpCircle,
  FiImage,
  FiLayers,
  FiLayout,
  FiNavigation,
  FiRepeat,
  FiSettings,
  FiShield,
  FiShoppingBag,
  FiSliders,
  FiStar,
  FiUsers,
  FiVolume2,
} from "react-icons/fi";

export interface NavItem {
  label: string;
  href: string;
  icon: IconType;
  superAdminOnly?: boolean;
  badgeKey?: "pendingBookings";
  /** Extra route prefixes that should highlight this item as active. */
  matchPrefixes?: string[];
}

export interface NavGroup {
  id: string;
  label: string;
  icon?: IconType;
  collapsible?: boolean;
  defaultOpen?: boolean;
  superAdminOnly?: boolean;
  items: NavItem[];
}

export interface CommandItem {
  label: string;
  group: string;
  href: string;
  keywords?: string;
  icon: IconType;
  superAdminOnly?: boolean;
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: "overview",
    label: "Overview",
    collapsible: false,
    items: [
      { label: "Dashboard", href: "/admin/dashboard", icon: FiGrid },
      { label: "Reports", href: "/admin/dashboard/reports", icon: FiFileText },
    ],
  },
  {
    id: "operations",
    label: "Operations",
    collapsible: false,
    items: [
      {
        label: "Bookings Hub",
        href: "/admin/dashboard/bookings",
        icon: FiCalendar,
        badgeKey: "pendingBookings",
        matchPrefixes: [
          "/admin/dashboard/private-bookings",
          "/admin/dashboard/group-bookings",
          "/admin/dashboard/product-bookings",
          "/admin/dashboard/services-bookings",
          "/admin/dashboard/transfer-bookings",
        ],
      },
      {
        label: "Reviews Hub",
        href: "/admin/dashboard/reviews",
        icon: FiStar,
        matchPrefixes: [
          "/admin/dashboard/excursion-reviews",
          "/admin/dashboard/product-reviews",
          "/admin/dashboard/site-service-item-reviews",
          "/admin/dashboard/service-reviews",
          "/admin/dashboard/transfer-reviews",
        ],
      },
    ],
  },
  {
    id: "catalog",
    label: "Catalog",
    icon: FiCompass,
    collapsible: true,
    defaultOpen: true,
    items: [
      { label: "Private Excursions", href: "/admin/dashboard/private-excursions", icon: FiNavigation },
      { label: "Group Excursions", href: "/admin/dashboard/group-excursions", icon: FiUsers },
      {
        label: "Excursion Setup",
        href: "/admin/dashboard/excursion-setup",
        icon: FiSliders,
        matchPrefixes: [
          "/admin/dashboard/excursion-categories",
          "/admin/dashboard/attractions",
          "/admin/dashboard/excursion-services",
          "/admin/dashboard/vehicle-private",
        ],
      },
      { label: "All Products", href: "/admin/dashboard/products", icon: FiShoppingBag },
      {
        label: "Store Setup",
        href: "/admin/dashboard/store-setup",
        icon: FiLayers,
        matchPrefixes: [
          "/admin/dashboard/product-categories",
          "/admin/dashboard/product-subcategories",
          "/admin/dashboard/delivery-products",
        ],
      },
      { label: "Site Services", href: "/admin/dashboard/site-services", icon: FiBriefcase },
      { label: "Service Items", href: "/admin/dashboard/site-service-items", icon: FiSliders },
      {
        label: "Transfers",
        href: "/admin/dashboard/transfer-services",
        icon: FiRepeat,
        matchPrefixes: ["/admin/dashboard/transfer-locations"],
      },
    ],
  },
  {
    id: "content",
    label: "Website & Content",
    icon: FiBookOpen,
    collapsible: true,
    defaultOpen: true,
    items: [
      { label: "Banners", href: "/admin/dashboard/banners", icon: FiLayout },
      { label: "News Ticker", href: "/admin/dashboard/news", icon: FiVolume2 },
      { label: "Blogs", href: "/admin/dashboard/blogs", icon: FiBookOpen },
      { label: "FAQs", href: "/admin/dashboard/faqs", icon: FiHelpCircle },
      { label: "Site Images & Heroes", href: "/admin/dashboard/site-images", icon: FiImage },
    ],
  },
  {
    id: "settings",
    label: "System & Settings",
    icon: FiSettings,
    collapsible: true,
    defaultOpen: false,
    items: [
      { label: "General Settings", href: "/admin/dashboard/site-settings", icon: FiSettings },
      {
        label: "Pricing & Localization",
        href: "/admin/dashboard/localization",
        icon: FiSliders,
        matchPrefixes: [
          "/admin/dashboard/age-settings",
          "/admin/dashboard/currencies",
          "/admin/dashboard/countries",
        ],
      },
      { label: "Admin Users", href: "/admin/dashboard/admins", icon: FiShield, superAdminOnly: true },
    ],
  },
];

export function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (item.href === "/admin/dashboard") return pathname === item.href;
  if (pathname === item.href || pathname.startsWith(`${item.href}/`)) return true;
  return Boolean(
    item.matchPrefixes?.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
  );
}

export const COMMAND_ITEMS: CommandItem[] = [
  ...NAV_GROUPS.flatMap((group) =>
    group.items.map((item) => ({
      label: item.label,
      group: group.label,
      href: item.href,
      icon: item.icon,
      superAdminOnly: item.superAdminOnly,
    }))
  ),
  { label: "Bookings: Private Tours", group: "Operations", href: "/admin/dashboard/bookings?tab=private", keywords: "orders reservations", icon: FiCalendar },
  { label: "Bookings: Group Tours", group: "Operations", href: "/admin/dashboard/bookings?tab=group", keywords: "orders reservations", icon: FiCalendar },
  { label: "Bookings: Products", group: "Operations", href: "/admin/dashboard/bookings?tab=products", keywords: "delivery orders", icon: FiCalendar },
  { label: "Bookings: Site Services", group: "Operations", href: "/admin/dashboard/bookings?tab=services", keywords: "rentals real estate vip", icon: FiCalendar },
  { label: "Bookings: Transfers", group: "Operations", href: "/admin/dashboard/bookings?tab=transfers", keywords: "airport rides", icon: FiCalendar },
  { label: "Reviews: Excursions", group: "Operations", href: "/admin/dashboard/reviews?tab=excursions", keywords: "ratings feedback", icon: FiStar },
  { label: "Reviews: Products", group: "Operations", href: "/admin/dashboard/reviews?tab=products", keywords: "ratings feedback", icon: FiStar },
  { label: "Reviews: Site Services", group: "Operations", href: "/admin/dashboard/reviews?tab=services", keywords: "ratings feedback", icon: FiStar },
  { label: "Reviews: Transfers", group: "Operations", href: "/admin/dashboard/reviews?tab=transfers", keywords: "ratings feedback", icon: FiStar },
  { label: "Excursion Categories", group: "Catalog", href: "/admin/dashboard/excursion-setup?tab=categories", keywords: "setup tours", icon: FiSliders },
  { label: "Attractions & Add-ons", group: "Catalog", href: "/admin/dashboard/excursion-setup?tab=attractions", keywords: "setup tours", icon: FiSliders },
  { label: "Extra Services", group: "Catalog", href: "/admin/dashboard/excursion-setup?tab=services", keywords: "setup tours addons", icon: FiSliders },
  { label: "Private Vehicles", group: "Catalog", href: "/admin/dashboard/excursion-setup?tab=vehicles", keywords: "cars vans fleet", icon: FiSliders },
  { label: "Product Categories", group: "Catalog", href: "/admin/dashboard/store-setup?tab=categories", keywords: "store setup", icon: FiLayers },
  { label: "Product Subcategories", group: "Catalog", href: "/admin/dashboard/store-setup?tab=subcategories", keywords: "store setup", icon: FiLayers },
  { label: "Delivery Pricing", group: "Catalog", href: "/admin/dashboard/store-setup?tab=delivery", keywords: "hotel shipping fees", icon: FiLayers },
  { label: "Age Settings", group: "System & Settings", href: "/admin/dashboard/localization?tab=age-settings", keywords: "adult child infant", icon: FiSliders },
  { label: "Currencies & Rates", group: "System & Settings", href: "/admin/dashboard/localization?tab=currencies", keywords: "usd eur exchange", icon: FiSliders },
  { label: "Countries & Dial Codes", group: "System & Settings", href: "/admin/dashboard/localization?tab=countries", keywords: "iso phone", icon: FiSliders },
];
