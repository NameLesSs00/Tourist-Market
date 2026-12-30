"use client";

import React, { useCallback, useMemo, useState } from "react";
import { FiArrowDown, FiArrowUp, FiImage, FiThumbsUp } from "react-icons/fi";
import {
  ConfirmDialog,
  DataTable,
  PageHeader,
  SearchInput,
  type DataTableColumn,
} from "@/components/adminComp/Shared";
import {
  useAdminFaqCategoriesQuery,
  useAdminWebsiteFaqsQuery,
  useCreateWebsiteFaqMutation,
  useDeleteWebsiteFaqMutation,
  useReorderWebsiteFaqMutation,
  useUpdateWebsiteFaqMutation,
} from "@/features/faq/useWebsiteFaqAdmin";
import type { WebsiteFaqItem, WebsiteFaqUpsertPayload } from "@/models/websiteFaq";
import { WebsiteFaqFormPanel } from "./WebsiteFaqFormPanel";

const PAGE_SIZE = 15;

export function WebsiteFaqManagerComp() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<number | undefined>(
    undefined
  );
  const [formTarget, setFormTarget] = useState<WebsiteFaqItem | null | undefined>(
    undefined
  );
  const [deleteTarget, setDeleteTarget] = useState<WebsiteFaqItem | null>(null);

  const categoriesQuery = useAdminFaqCategoriesQuery({
    language: "en",
    pageNumber: 1,
    pageSize: 100,
  });
  const categories = categoriesQuery.data?.items ?? [];

  const listQuery = useAdminWebsiteFaqsQuery({
    language: "en",
    faqCategoryId: categoryFilter,
    search: search.trim() || undefined,
    pageNumber: page,
    pageSize: PAGE_SIZE,
  });

  const createMutation = useCreateWebsiteFaqMutation();
  const updateMutation = useUpdateWebsiteFaqMutation();
  const deleteMutation = useDeleteWebsiteFaqMutation();
  const reorderMutation = useReorderWebsiteFaqMutation();

  const items = useMemo(() => {
    const raw = listQuery.data?.items ?? [];
    return [...raw].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
  }, [listQuery.data]);

  const totalCount = listQuery.data?.totalCount ?? items.length;
  const totalPages = Math.max(1, listQuery.data?.totalPages ?? 1);

  const handleSearch = useCallback((val: string) => {
    setSearch(val);
    setPage(1);
  }, []);

  const handleMove = (item: WebsiteFaqItem, direction: "up" | "down") => {
    const nextOrder =
      direction === "up"
        ? Math.max(1, (item.displayOrder || 1) - 1)
        : (item.displayOrder || 1) + 1;
    if (nextOrder === item.displayOrder) return;
    reorderMutation.mutate({ id: item.id, newDisplayOrder: nextOrder });
  };

  const columns: DataTableColumn<WebsiteFaqItem>[] = [
    {
      key: "displayOrder",
      header: "Order",
      className: "w-28",
      render: (row) => (
        <div className="inline-flex items-center gap-1">
          <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-lg bg-[#0E4A68]/10 px-2 text-xs font-bold text-[#0E4A68]">
            #{row.displayOrder}
          </span>
          <button
            type="button"
            title="Move Up"
            disabled={reorderMutation.isPending || row.displayOrder <= 1}
            onClick={() => handleMove(row, "up")}
            className="rounded-md border border-slate-200 p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
          >
            <FiArrowUp size={13} />
          </button>
          <button
            type="button"
            title="Move Down"
            disabled={reorderMutation.isPending}
            onClick={() => handleMove(row, "down")}
            className="rounded-md border border-slate-200 p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
          >
            <FiArrowDown size={13} />
          </button>
        </div>
      ),
    },
    {
      key: "question",
      header: "Question & Category",
      render: (row) => (
        <div className="flex items-center gap-3 min-w-0">
          {row.imageUrl ? (
            <img
              src={row.imageUrl}
              alt={row.question}
              className="h-11 w-16 shrink-0 rounded-lg border border-slate-200 object-cover"
            />
          ) : (
            <div className="flex h-11 w-16 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-300">
              <FiImage size={16} />
            </div>
          )}
          <div className="min-w-0 space-y-0.5">
            {row.faqCategoryName && (
              <span className="inline-flex rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                {row.faqCategoryName}
              </span>
            )}
            <p className="font-semibold text-sm text-[#0E4A68] line-clamp-1 max-w-md">
              {row.question}
            </p>
            <p className="text-xs text-slate-500 line-clamp-1 max-w-md">
              {row.answer}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "helpfulCount",
      header: "Helpful",
      className: "w-24",
      render: (row) => (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
          <FiThumbsUp size={11} />
          {row.helpfulCount ?? 0}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Website FAQs"
        description="Manage categorized FAQs with optional images displayed on the public FAQ page and homepage."
        actionLabel="Add Website FAQ"
        onAction={() => setFormTarget(null)}
      />

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="w-full sm:max-w-sm">
          <SearchInput
            value={search}
            onChange={handleSearch}
            placeholder="Search Website FAQs..."
          />
        </div>

        <select
          value={categoryFilter ?? ""}
          onChange={(e) => {
            setCategoryFilter(e.target.value ? Number(e.target.value) : undefined);
            setPage(1);
          }}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-[#0E4A68] focus:border-[#0E4A68] focus:outline-none cursor-pointer"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <DataTable
        columns={columns}
        rows={items}
        getRowKey={(row) => String(row.id)}
        isLoading={listQuery.isLoading}
        isFetching={listQuery.isFetching}
        emptyTitle="No Website FAQs yet"
        emptyDescription="Create your first categorized Website FAQ (you can also attach a helpful photo)."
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

      <WebsiteFaqFormPanel
        target={formTarget}
        categories={categories}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        onClose={() => setFormTarget(undefined)}
        onCreate={(payload: WebsiteFaqUpsertPayload) =>
          createMutation.mutate(payload, {
            onSuccess: () => setFormTarget(undefined),
          })
        }
        onUpdate={(args: { id: number; payload: WebsiteFaqUpsertPayload }) =>
          updateMutation.mutate(args, {
            onSuccess: () => setFormTarget(undefined),
          })
        }
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Website FAQ"
        description="Are you sure you want to delete this Website FAQ and its image?"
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

export default WebsiteFaqManagerComp;
