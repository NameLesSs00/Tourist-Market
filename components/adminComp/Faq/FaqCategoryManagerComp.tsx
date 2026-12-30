"use client";

import React, { useCallback, useState } from "react";
import {
  ConfirmDialog,
  DataTable,
  PageHeader,
  SearchInput,
  type DataTableColumn,
} from "@/components/adminComp/Shared";
import {
  useAdminFaqCategoriesQuery,
  useCreateFaqCategoryMutation,
  useDeleteFaqCategoryMutation,
  useUpdateFaqCategoryMutation,
} from "@/features/faq/useWebsiteFaqAdmin";
import type { FaqCategoryItem, FaqCategoryUpsertRequest } from "@/models/websiteFaq";
import { FaqCategoryFormPanel } from "./FaqCategoryFormPanel";

const PAGE_SIZE = 15;

export function FaqCategoryManagerComp() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [formTarget, setFormTarget] = useState<FaqCategoryItem | null | undefined>(
    undefined
  );
  const [deleteTarget, setDeleteTarget] = useState<FaqCategoryItem | null>(null);

  const listQuery = useAdminFaqCategoriesQuery({
    language: "en",
    search: search.trim() || undefined,
    pageNumber: page,
    pageSize: PAGE_SIZE,
  });

  const createMutation = useCreateFaqCategoryMutation();
  const updateMutation = useUpdateFaqCategoryMutation();
  const deleteMutation = useDeleteFaqCategoryMutation();

  const items = listQuery.data?.items ?? [];
  const totalCount = listQuery.data?.totalCount ?? items.length;
  const totalPages = Math.max(1, listQuery.data?.totalPages ?? 1);

  const handleSearch = useCallback((val: string) => {
    setSearch(val);
    setPage(1);
  }, []);

  const columns: DataTableColumn<FaqCategoryItem>[] = [
    {
      key: "name",
      header: "Category Name (EN)",
      render: (row) => (
        <span className="font-semibold text-sm text-[#0E4A68]">{row.name}</span>
      ),
    },
    {
      key: "createdAt",
      header: "Created",
      className: "w-44",
      render: (row) => {
        const raw = row.updatedAt || row.createdAt;
        return (
          <span className="text-xs text-slate-500">
            {raw
              ? new Date(raw).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })
              : "-"}
          </span>
        );
      },
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="FAQ Categories"
        description="Organize Website FAQs into clear categories for visitor filtering."
        actionLabel="Add Category"
        onAction={() => setFormTarget(null)}
      />

      <div className="w-full sm:max-w-sm">
        <SearchInput
          value={search}
          onChange={handleSearch}
          placeholder="Search FAQ categories..."
        />
      </div>

      <DataTable
        columns={columns}
        rows={items}
        getRowKey={(row) => String(row.id)}
        isLoading={listQuery.isLoading}
        isFetching={listQuery.isFetching}
        emptyTitle="No FAQ categories yet"
        emptyDescription="Add your first FAQ category so Website FAQs can be grouped cleanly."
        onEdit={(row) => setFormTarget(row)}
        onDelete={(row) => setDeleteTarget(row)}
        pagination={{
          pageNumber: page,
          pageSize: PAGE_SIZE,
          totalPages,
          totalCount,
          hasPreviousPage: page > 1,
          hasNextPage: page < totalPages,
          onPageChange: setPage,
        }}
      />

      <FaqCategoryFormPanel
        target={formTarget}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        onClose={() => setFormTarget(undefined)}
        onCreate={(body: FaqCategoryUpsertRequest) =>
          createMutation.mutate(body, { onSuccess: () => setFormTarget(undefined) })
        }
        onUpdate={(args: { id: number; body: FaqCategoryUpsertRequest }) =>
          updateMutation.mutate(args, { onSuccess: () => setFormTarget(undefined) })
        }
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete FAQ Category"
        description="Are you sure you want to delete this FAQ category?"
        confirmLabel="Delete"
        isLoading={deleteMutation.isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) return;
          deleteMutation.mutate(deleteTarget.id, {
            onSuccess: () => setDeleteTarget(null),
          });
        }}
      />
    </div>
  );
}

export default FaqCategoryManagerComp;
