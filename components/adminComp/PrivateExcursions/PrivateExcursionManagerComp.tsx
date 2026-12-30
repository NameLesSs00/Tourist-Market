"use client";

import React, { useMemo, useState } from "react";
import {
  ConfirmDialog,
  DataTable,
  ExcursionFaqsPanel,
  ExcursionImagesPanel,
  PageHeader,
  SearchInput,
} from "@/components/adminComp/Shared";
import { useExcursionCategoriesQuery } from "@/features/excursionCategories/useExcursionCategoryAdmin";
import {
  useCreatePrivateExcursionMutation,
  useDeletePrivateExcursionMutation,
  usePrivateExcursionsQuery,
  useUpdatePrivateExcursionMutation,
} from "@/features/privateExcursions/usePrivateExcursionAdmin";
import { useSwapReorderMutation } from "@/features/shared/useSwapReorder";
import type { PrivateExcursionListItem } from "@/models/privateExcursion";
import {
  buildPrivateExcursionColumns,
  ExcursionDetailsPanel,
  PrivateExcursionAvailabilityPanel,
  PrivateExcursionVehiclePricingPanel,
} from "./components";
import { PrivateExcursionFormPanel } from "./PrivateExcursionFormPanel";

const PAGE_SIZE = 10;

export function PrivateExcursionManagerComp() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "unpublished">("all");

  const listQuery = usePrivateExcursionsQuery({
    page,
    pageSize: PAGE_SIZE,
    categoryId: categoryFilter || undefined,
    isActive:
      statusFilter === "published"
        ? true
        : statusFilter === "unpublished"
        ? false
        : undefined,
  });

  // Backend list/detail DTOs currently omit `isActive`; fetch unpublished IDs to show accurate status badges and edit toggle state.
  const unpublishedQuery = usePrivateExcursionsQuery({
    page: 1,
    pageSize: 100,
    isActive: false,
  });

  const unpublishedIds = useMemo(
    () => new Set((unpublishedQuery.data?.data?.items ?? []).map((item) => item.id)),
    [unpublishedQuery.data]
  );

  const categoriesQuery = useExcursionCategoriesQuery({ pageSize: 100 });
  const categoryList = categoriesQuery.data?.items ?? [];

  const createMutation = useCreatePrivateExcursionMutation();
  const updateMutation = useUpdatePrivateExcursionMutation();
  const deleteMutation = useDeletePrivateExcursionMutation();
  const reorderMutation = useSwapReorderMutation(
    "private-excursion",
    "Private excursion"
  );

  const [formTarget, setFormTarget] = useState<PrivateExcursionListItem | null | undefined>(undefined);
  const [deleteTarget, setDeleteTarget] = useState<PrivateExcursionListItem | null>(null);
  const [availabilityTarget, setAvailabilityTarget] = useState<PrivateExcursionListItem | null>(null);
  const [vehiclePricingTarget, setVehiclePricingTarget] = useState<PrivateExcursionListItem | null>(null);
  const [detailsTarget, setDetailsTarget] = useState<{ id: string; title: string } | null>(null);
  const [photosTarget, setPhotosTarget] = useState<PrivateExcursionListItem | null>(null);
  const [faqsTarget, setFaqsTarget] = useState<PrivateExcursionListItem | null>(null);

  const rawItems = listQuery.data?.data?.items ?? [];

  const displayedItems = useMemo(() => {
    const items = rawItems.map((item) => ({
      ...item,
      isActive:
        typeof item.isActive === "boolean"
          ? item.isActive
          : statusFilter === "unpublished"
          ? false
          : !unpublishedIds.has(item.id),
    }));

    if (!search.trim()) return items;
    const q = search.trim().toLowerCase();
    return items.filter(
      (item) =>
        item.title?.toLowerCase().includes(q) ||
        item.subtitle?.toLowerCase().includes(q) ||
        item.excursionType?.toLowerCase().includes(q) ||
        item.slug?.toLowerCase().includes(q)
    );
  }, [rawItems, search, statusFilter, unpublishedIds]);

  const totalCount = listQuery.data?.data?.totalCount ?? displayedItems.length;
  const totalPages = Math.max(1, listQuery.data?.data?.totalPages ?? 1);

  const columns = useMemo(
    () =>
      buildPrivateExcursionColumns({
        onManageAvailability: (item) => setAvailabilityTarget(item),
        onManageVehiclePricing: (item) => setVehiclePricingTarget(item),
        onManageDetails: (item) => setDetailsTarget({ id: item.id, title: item.title }),
        onManagePhotos: (item) => setPhotosTarget(item),
        onManageFaqs: (item) => setFaqsTarget(item),
        onReorder: (id, newDisplayOrder) =>
          reorderMutation.mutate({ id, newDisplayOrder }),
        isReordering: reorderMutation.isPending,
      }),
    [
      setAvailabilityTarget,
      setVehiclePricingTarget,
      setDetailsTarget,
      setPhotosTarget,
      setFaqsTarget,
      reorderMutation,
    ]
  );

  return (
    <div className="space-y-6 p-6 sm:p-8">
      <PageHeader
        title="Private Excursions"
        description="Create and manage exclusive tailor-made private tours, operating schedules, vehicle pricing tiers, attractions and extra services."
        actionLabel="New Private Excursion"
        onAction={() => setFormTarget(null)}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <SearchInput
            value={search}
            onChange={(val) => { setSearch(val); setPage(1); }}
            placeholder="Search by title, excursion type, or slug..."
          />
          <select
            value={categoryFilter}
            onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}
            className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2.5 text-xs text-[#0F172A] outline-none transition focus:border-[#0E4A68]"
          >
            <option value="">All Excursion Categories</option>
            {categoryList.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          <div className="inline-flex rounded-xl bg-[#F1F5F9] p-1 text-xs font-semibold text-[#64748B]">
            {(["all", "published", "unpublished"] as const).map((filterKey) => (
              <button
                key={filterKey}
                type="button"
                onClick={() => {
                  setStatusFilter(filterKey);
                  setPage(1);
                }}
                className={`rounded-lg px-3 py-1.5 capitalize transition-all cursor-pointer ${
                  statusFilter === filterKey
                    ? "bg-white text-[#0F172A] shadow-xs"
                    : "hover:text-[#0F172A]"
                }`}
              >
                {filterKey}
              </button>
            ))}
          </div>
        </div>
        <div className="text-xs font-medium text-[#64748B]">
          Total: <span className="font-semibold text-[#083952]">{totalCount}</span> excursions
        </div>
      </div>

      <DataTable<PrivateExcursionListItem>
        columns={columns}
        rows={displayedItems}
        getRowKey={(item) => item.id}
        isLoading={listQuery.isLoading}
        isFetching={listQuery.isFetching}
        emptyTitle={search.trim() ? `No excursions match "${search}"` : "No private excursions found"}
        emptyDescription="Try another keyword or create your first private excursion."
        onEdit={(item) => setFormTarget(item)}
        onDelete={(item) => setDeleteTarget(item)}
        pagination={{
          pageNumber: page,
          pageSize: PAGE_SIZE,
          totalPages,
          totalCount,
          hasPreviousPage: page > 1,
          hasNextPage: page < totalPages,
          onPageChange: (newPage) => setPage(newPage),
        }}
      />

      <PrivateExcursionFormPanel
        open={formTarget !== undefined}
        onClose={() => setFormTarget(undefined)}
        excursion={formTarget}
        onSubmitCreate={(data) => {
          createMutation.mutate(data, {
            onSuccess: (res) => {
              setFormTarget(undefined);
              const createdId = res.data.id;
              if (createdId) {
                setDetailsTarget({ id: createdId, title: data.body.title.en || "New Excursion" });
              }
            },
          });
        }}
        onSubmitUpdate={(data) => {
          updateMutation.mutate(data, { onSuccess: () => setFormTarget(undefined) });
        }}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
      />

      <PrivateExcursionAvailabilityPanel open={Boolean(availabilityTarget)} excursion={availabilityTarget} onClose={() => setAvailabilityTarget(null)} />
      <PrivateExcursionVehiclePricingPanel open={Boolean(vehiclePricingTarget)} excursion={vehiclePricingTarget} onClose={() => setVehiclePricingTarget(null)} />
      <ExcursionDetailsPanel open={Boolean(detailsTarget)} excursion={detailsTarget} onClose={() => setDetailsTarget(null)} />
      <ExcursionImagesPanel open={Boolean(photosTarget)} excursion={photosTarget} onClose={() => setPhotosTarget(null)} />
      <ExcursionFaqsPanel open={Boolean(faqsTarget)} excursion={faqsTarget} onClose={() => setFaqsTarget(null)} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Private Excursion"
        description={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmLabel="Delete Excursion"
        isLoading={deleteMutation.isPending}
        onConfirm={() => deleteTarget && deleteMutation.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default PrivateExcursionManagerComp;
