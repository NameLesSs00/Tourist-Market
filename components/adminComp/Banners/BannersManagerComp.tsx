"use client";

import React, { useCallback, useMemo, useState } from "react";
import { FiArrowDown, FiArrowUp, FiClock, FiImage } from "react-icons/fi";
import {
  ConfirmDialog,
  DataTable,
  PageHeader,
  SearchInput,
  type DataTableColumn,
} from "@/components/adminComp/Shared";
import {
  useAdminBannersQuery,
  useCreateBannerMutation,
  useDeleteBannerMutation,
  useReorderBannerMutation,
  useToggleBannerActiveMutation,
  useUpdateBannerMutation,
} from "@/features/banners/useBannersAdmin";
import type {
  BannerCreateRequest,
  BannerItem,
  BannerUpdateRequest,
} from "@/models/banner";
import { BannerFormPanel } from "./BannerFormPanel";
import { BannerImagesPanel } from "./BannerImagesPanel";

const PAGE_SIZE = 10;

type StatusFilter = "all" | "active" | "inactive";

export function BannersManagerComp() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [formTarget, setFormTarget] = useState<BannerItem | null | undefined>(
    undefined
  );
  const [imagesTarget, setImagesTarget] = useState<BannerItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BannerItem | null>(null);

  const listQuery = useAdminBannersQuery({
    language: "en",
    isActive:
      statusFilter === "all" ? undefined : statusFilter === "active",
    search: search.trim() || undefined,
    pageNumber: page,
    pageSize: PAGE_SIZE,
  });

  const createMutation = useCreateBannerMutation();
  const updateMutation = useUpdateBannerMutation();
  const deleteMutation = useDeleteBannerMutation();
  const toggleActiveMutation = useToggleBannerActiveMutation();
  const reorderMutation = useReorderBannerMutation();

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

  const handleCreate = (body: BannerCreateRequest) => {
    createMutation.mutate(body, {
      onSuccess: (created) => {
        setFormTarget(undefined);
        setImagesTarget(created);
      },
    });
  };

  const handleUpdate = (args: { id: number; body: BannerUpdateRequest }) => {
    updateMutation.mutate(args, {
      onSuccess: () => setFormTarget(undefined),
    });
  };

  const handleMove = (item: BannerItem, direction: "up" | "down") => {
    const nextOrder =
      direction === "up"
        ? Math.max(1, (item.displayOrder || 1) - 1)
        : (item.displayOrder || 1) + 1;
    if (nextOrder === item.displayOrder) return;
    reorderMutation.mutate({ id: item.id, newDisplayOrder: nextOrder });
  };

  const columns: DataTableColumn<BannerItem>[] = [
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
      key: "banner",
      header: "Banner",
      render: (row) => {
        const thumb = row.images?.[0]?.imageUrl;
        return (
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-12 w-20 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 flex items-center justify-center">
              {thumb ? (
                <img
                  src={thumb}
                  alt={row.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <FiImage className="text-slate-400" size={18} />
              )}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-sm text-[#0E4A68] truncate max-w-xs">
                {row.name}
              </p>
              {row.description && (
                <p className="text-xs text-slate-500 line-clamp-1 max-w-xs">
                  {row.description}
                </p>
              )}
            </div>
          </div>
        );
      },
    },
    {
      key: "duration",
      header: "Duration",
      className: "w-28",
      render: (row) => (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
          <FiClock size={12} />
          {row.duration}s
        </span>
      ),
    },
    {
      key: "images",
      header: "Images",
      className: "w-32",
      render: (row) => (
        <button
          type="button"
          onClick={() => setImagesTarget(row)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#0E4A68]/25 bg-[#0E4A68]/5 px-2.5 py-1.5 text-xs font-semibold text-[#0E4A68] hover:bg-[#0E4A68]/10 transition cursor-pointer"
        >
          <FiImage size={13} />
          <span>{row.images?.length ?? 0} Photos</span>
        </button>
      ),
    },
    {
      key: "isActive",
      header: "Status",
      className: "w-32",
      render: (row) => (
        <button
          type="button"
          role="switch"
          aria-checked={row.isActive}
          disabled={toggleActiveMutation.isPending}
          onClick={() =>
            toggleActiveMutation.mutate({ id: row.id, isActive: !row.isActive })
          }
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer disabled:opacity-50 ${
            row.isActive
              ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
              : "bg-slate-200 text-slate-600 hover:bg-slate-300"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              row.isActive ? "bg-emerald-600" : "bg-slate-500"
            }`}
          />
          {row.isActive ? "Active" : "Inactive"}
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Homepage Popup Banners"
        description="Manage promotional popup banners displayed when visitors open the homepage."
        actionLabel="Add Banner"
        onAction={() => setFormTarget(null)}
      />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="w-full sm:max-w-sm">
          <SearchInput
            value={search}
            onChange={handleSearch}
            placeholder="Search banners by title or description..."
          />
        </div>

        <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
          {(["all", "active", "inactive"] as StatusFilter[]).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => {
                setStatusFilter(status);
                setPage(1);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition cursor-pointer ${
                statusFilter === status
                  ? "bg-[#0E4A68] text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <DataTable
        columns={columns}
        rows={items}
        getRowKey={(row) => String(row.id)}
        isLoading={listQuery.isLoading}
        isFetching={listQuery.isFetching}
        emptyTitle="No banners configured yet"
        emptyDescription="Create a banner and upload photos to display a popup window on the homepage."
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

      <BannerFormPanel
        target={formTarget}
        defaultDisplayOrder={nextDisplayOrder}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        onClose={() => setFormTarget(undefined)}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
      />

      <BannerImagesPanel
        banner={imagesTarget}
        onClose={() => setImagesTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Banner"
        description="Are you sure you want to permanently delete this banner along with all of its images?"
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

export default BannersManagerComp;
