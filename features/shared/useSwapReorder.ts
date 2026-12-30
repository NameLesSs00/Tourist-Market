"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  reorderGroupExcursion,
  reorderPrivateExcursion,
  reorderProduct,
  reorderProductCategories,
  reorderProductSubcategory,
  reorderSiteService,
  reorderSubService,
  type BulkReorderItem,
} from "@/clientApi/reorderApi";
import { extractErrorMessage } from "@/features/auth/useAuth";

export type ReorderEntityKind =
  | "group-excursion"
  | "private-excursion"
  | "product"
  | "product-subcategory"
  | "site-service"
  | "sub-service";

const SWAP_FN: Record<
  ReorderEntityKind,
  (id: string, newDisplayOrder: number) => Promise<unknown>
> = {
  "group-excursion": reorderGroupExcursion,
  "private-excursion": reorderPrivateExcursion,
  product: reorderProduct,
  "product-subcategory": reorderProductSubcategory,
  "site-service": reorderSiteService,
  "sub-service": reorderSubService,
};

/**
 * Shared swap-reorder mutation hook for any entity supporting PATCH /{id}/reorder.
 * Invalidates all queries so both Admin tables and Public listings refresh immediately.
 */
export function useSwapReorderMutation(kind: ReorderEntityKind, label: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      newDisplayOrder,
    }: {
      id: string;
      newDisplayOrder: number;
    }) => SWAP_FN[kind](id, newDisplayOrder),
    onSuccess: () => {
      toast.success(`${label} order updated.`);
      qc.invalidateQueries();
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || `Failed to reorder ${label.toLowerCase()}.`);
    },
  });
}

/**
 * Bulk reorder mutation for Product Categories (PUT /Productcategories/reorder).
 */
export function useReorderProductCategoriesMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (items: BulkReorderItem[]) => reorderProductCategories(items),
    onSuccess: () => {
      toast.success("Product category order updated.");
      qc.invalidateQueries();
    },
    onError: (err) => {
      toast.error(
        extractErrorMessage(err) || "Failed to reorder product categories."
      );
    },
  });
}
