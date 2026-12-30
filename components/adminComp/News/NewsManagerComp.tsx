"use client";

import React, { useCallback, useMemo, useState } from "react";
import { FiArrowDown, FiArrowUp, FiVolume2 } from "react-icons/fi";
import {
  ConfirmDialog,
  DataTable,
  PageHeader,
  SearchInput,
  type DataTableColumn,
} from "@/components/adminComp/Shared";
import {
  useAdminNewsQuery,
  useCreateNewsMutation,
  useDeleteNewsMutation,
  useReorderNewsMutation,
  useUpdateNewsMutation,
} from "@/features/news/useNewsAdmin";
import type {
  NewsCreateRequest,
  NewsItem,
  NewsUpdateRequest,
} from "@/models/news";
import { NewsFormPanel } from "./NewsFormPanel";
import { NewsTickerSettingsCard } from "./NewsTickerSettingsCard";

const PAGE_SIZE = 15;

export function NewsManagerComp() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [formTarget, setFormTarget] = useState<NewsItem | null | undefined>(
    undefined
  );
  const [deleteTarget, setDeleteTarget] = useState<NewsItem | null>(null);

  const listQuery = useAdminNewsQuery({
    language: "en",
    search: search.trim() || undefined,
    pageNumber: page,
    pageSize: PAGE_SIZE,
  });

  const createMutation = useCreateNewsMutation();
  const updateMutation = useUpdateNewsMutation();
  const deleteMutation = useDeleteNewsMutation();
  const reorderMutation = useReorderNewsMutation();

  const items = useMemo(() => {
    const raw = listQuery.data?.items ?? [];
    return [...raw].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
  }, [listQuery.data]);

  const totalCount = listQuery.data?.totalCount ?? items.length;
  const totalPages = Math.max(1, listQuery.data?.totalPages ?? 1);
  const nextDisplayOrder = useMemo(() => {
    if (items.length === 0) return 1;
    return Math.max(...items.map((i) => i.displayOrder || 0)) + 1;
  }, [items]);

  const handleSearch = useCallback((val: string) => {
    setSearch(val);
    setPage(1);
  }, []);

  const handleCreate = (body: NewsCreateRequest) => {
    createMutation.mutate(body, {
      onSuccess: () => setFormTarget(undefined),
    });
  };

  const handleUpdate = (args: { id: number; body: NewsUpdateRequest }) => {
    updateMutation.mutate(args, {
      onSuccess: () => setFormTarget(undefined),
    });
  };

  const handleMove = (item: NewsItem, direction: "up" | "down") => {
    const nextOrder =
      direction === "up"
        ? Math.max(1, (item.displayOrder || 1) - 1)
        : (item.displayOrder || 1) + 1;
    if (nextOrder === item.displayOrder) return;
    reorderMutation.mutate({ id: item.id, newDisplayOrder: nextOrder });
  };

  const columns: DataTableColumn<NewsItem>[] = [
    {
      key: "displayOrder",
      header: "Order",
      className: "w-28",
      render: (row) => (
        <div className="inline-flex items-center gap-1.5">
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
      key: "description",
      header: "Announcement (EN)",
      render: (row) => (
        <p className="max-w-2xl text-sm font-medium text-slate-800 line-clamp-2">
          {row.description}
        </p>
      ),
    },
    {
      key: "updatedAt",
      header: "Last Updated",
      className: "w-40",
      render: (row) => {
        const rawDate = row.updatedAt || row.createdAt;
        const formatted = rawDate
          ? new Date(rawDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })
          : "-";
        return <span className="text-xs text-slate-500">{formatted}</span>;
      },
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="News Ticker"
        description="Manage localized announcements that scroll smoothly under the website header."
        actionLabel="Add News"
        onAction={() => setFormTarget(null)}
      />

      <NewsTickerSettingsCard />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="w-full sm:max-w-sm">
          <SearchInput
            value={search}
            onChange={handleSearch}
            placeholder="Search news announcements..."
          />
        </div>
        <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
          <FiVolume2 className="text-[#D48C28]" />
          <span>{totalCount} total announcements</span>
        </div>
      </div>

      <DataTable
        columns={columns}
        rows={items}
        getRowKey={(row) => String(row.id)}
        isLoading={listQuery.isLoading}
        isFetching={listQuery.isFetching}
        emptyTitle="No news announcements yet"
        emptyDescription="Add your first announcement to show the scrolling news bar under the header."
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

      <NewsFormPanel
        target={formTarget}
        defaultDisplayOrder={nextDisplayOrder}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        onClose={() => setFormTarget(undefined)}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete News Announcement"
        description="Are you sure you want to permanently delete this news announcement? It will immediately disappear from the public news ticker."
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

export default NewsManagerComp;
