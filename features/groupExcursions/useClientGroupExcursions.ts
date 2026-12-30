import { keepPreviousData, useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getGroupExcursions } from "@/clientApi/groupExcursionApi";
import { getExcursionCategories } from "@/clientApi/excursionCategoryApi";
import { useCurrencyStore } from "@/features/currencies/currencyStore";
import type {
  GroupExcursionListResponse,
  GroupExcursionQueryParams,
} from "@/models/groupExcursion";
import type { ExcursionCategoryItem } from "@/models/excursionCategory";
import {
  sortTripsByDestinationOrder,
  sortTripTypesByDestinationOrder,
} from "@/shared/utils/tripDestinationOrder";

export const CLIENT_GROUP_EXCURSIONS_KEY = ["client", "group-excursions"] as const;
export const CLIENT_EXCURSION_CATEGORIES_KEY = ["client", "excursion-categories"] as const;

/**
 * Fetches public / client group excursions with caching and localization.
 */
export function useClientGroupExcursionsQuery(
  params: GroupExcursionQueryParams = {},
  locale: string = "en",
  currencyParam?: string
) {
  const storeCurrency = useCurrencyStore((state) => state.selectedCurrency.code);
  const currency = currencyParam || storeCurrency || "USD";

  return useQuery<GroupExcursionListResponse>({
    queryKey: [...CLIENT_GROUP_EXCURSIONS_KEY, "list", params, locale, currency],
    queryFn: async () => {
      const res = await getGroupExcursions({
        lang: locale,
        currency,
        ...params,
      });
      return {
        ...res,
        items: sortTripsByDestinationOrder(
          res.items ?? [],
          (item) => `${item.title || ""} ${item.slug || ""}`,
          (item) => (item as { displayOrder?: number }).displayOrder
        ),
      };
    },
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });
}

/**
 * Infinite query for endless scrolling group excursions.
 */
export function useClientInfiniteGroupExcursionsQuery(
  params: Omit<GroupExcursionQueryParams, "page"> = {},
  locale: string = "en",
  currencyParam?: string
) {
  const storeCurrency = useCurrencyStore((state) => state.selectedCurrency.code);
  const currency = currencyParam || storeCurrency || "USD";
  const pageSize = params.pageSize ?? 9;

  return useInfiniteQuery<GroupExcursionListResponse>({
    queryKey: [...CLIENT_GROUP_EXCURSIONS_KEY, "infinite", params, locale, currency],
    queryFn: async ({ pageParam = 1 }) => {
      const res = await getGroupExcursions({
        lang: locale,
        currency,
        ...params,
        page: pageParam as number,
        pageSize,
      });
      return {
        ...res,
        items: sortTripsByDestinationOrder(
          res.items ?? [],
          (item) => `${item.title || ""} ${item.slug || ""}`,
          (item) => (item as { displayOrder?: number }).displayOrder
        ),
      };
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.hasNextPage && lastPage.pageNumber < lastPage.totalPages) {
        return lastPage.pageNumber + 1;
      }
      return undefined;
    },
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });
}

/**
 * Fetches available excursion categories for filter dropdowns.
 */
export function useExcursionCategoriesQuery(
  locale: string = "en",
  isPrivate?: boolean
) {
  return useQuery<ExcursionCategoryItem[]>({
    queryKey: [...CLIENT_EXCURSION_CATEGORIES_KEY, "list", locale, isPrivate ?? "all"],
    queryFn: async () => {
      const response = await getExcursionCategories({
        lang: locale,
        pageSize: 50,
        isPrivate,
      });
      return sortTripTypesByDestinationOrder(
        (response.data.items as ExcursionCategoryItem[]) ?? []
      );
    },
    staleTime: 5 * 60 * 1000,
  });
}

