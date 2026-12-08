"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { FiEdit3, FiPlusCircle } from "react-icons/fi";
import { toast } from "sonner";
import {
  ConfirmDialog,
  DataTable,
  EntityFormPanel,
  PageHeader,
  SearchInput,
  emptyLocalized,
  type DataTableColumn,
  type FieldDef,
  type FormValues,
} from "@/components/adminComp/Shared";
import {
  useAdminFaqsQuery,
  useCreateFaq,
  useDeleteFaq,
  useFaqAllLanguagesQuery,
  useUpdateFaq,
} from "@/features/faq/useFaqAdmin";
import { extractErrorMessage } from "@/features/auth/useAuth";
import { LANG_FLAGS, type LocalizedText } from "@/models/localization";
import type { AdminFaq, FaqEntityType, FaqUpsertRequest } from "@/models/faq";

const PAGE_SIZE = 10;

type FaqScopeFilter = "all" | "Website" | "Transfer";

const FAQ_FIELDS: FieldDef[] = [
  {
    name: "entityType",
    label: "Page / Scope",
    type: "select",
    required: true,
    options: [
      { value: "Website", label: "Website (Home & General FAQ)" },
      { value: "Transfer", label: "Transfer Page" },
    ],
  },
  { name: "question", label: "Question", type: "localized", required: true, placeholder: "Type the question..." },
  { name: "answer", label: "Answer", type: "localized", multiline: true, required: true, placeholder: "Type the answer..." },
  { name: "displayOrder", label: "Display Order", type: "number", required: true, min: 0 },
];

/** Table shows English only; the `id` is never rendered. */
const FAQ_COLUMNS: DataTableColumn<AdminFaq>[] = [
  {
    key: "question",
    header: (
      <span className="inline-flex items-center gap-1.5">
        <span className="relative flex h-3 w-4 shrink-0 overflow-hidden rounded-xs border border-[#CBD5E1]">
          <Image src={LANG_FLAGS.en} alt="English" fill className="object-cover" sizes="16px" />
        </span>
        <span>Question</span>
      </span>
    ),
    className: "w-[38%]",
    render: (row) => <p className="line-clamp-2 font-semibold text-[#083952]">{row.question}</p>,
  },
  {
    key: "answer",
    header: (
      <span className="inline-flex items-center gap-1.5">
        <span className="relative flex h-3 w-4 shrink-0 overflow-hidden rounded-xs border border-[#CBD5E1]">
          <Image src={LANG_FLAGS.en} alt="English" fill className="object-cover" sizes="16px" />
        </span>
        <span>Answer</span>
      </span>
    ),
    render: (row) => <p className="line-clamp-2 text-[#64748B]">{row.answer}</p>,
  },
  {
    key: "entityType",
    header: "Scope",
    headerClassName: "w-28",
    render: (row) => {
      const scope = row.entityType || "Website";
      const badgeClass =
        scope === "Transfer"
          ? "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]"
          : scope === "SubService"
          ? "bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]"
          : scope === "Product"
          ? "bg-[#F3E8FF] text-[#7E22CE] border-[#E9D5FF]"
          : "bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]";
      return (
        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass}`}>
          {scope}
        </span>
      );
    },
  },
  {
    key: "displayOrder",
    header: "Order",
    headerClassName: "w-24 text-center",
    className: "text-center",
    render: (row) => (
      <span className="inline-flex min-w-8 items-center justify-center rounded-lg bg-[#D48C281A] px-2 py-1 text-xs font-semibold text-[#B9741A]">
        {row.displayOrder}
      </span>
    ),
  },
];

type PanelState = { mode: "create"; key: number } | { mode: "edit"; faq: AdminFaq } | null;

function toUpsert(values: FormValues, existingEntityId?: string | null): FaqUpsertRequest {
  return {
    entityType: String(values.entityType || "Website"),
    entityId: existingEntityId ?? null,
    question: values.question as LocalizedText,
    answer: values.answer as LocalizedText,
    displayOrder: Number(values.displayOrder) || 0,
    isActive: true,
  };
}

export function FaqManagerComp() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<FaqScopeFilter>("all");
  const [panel, setPanel] = useState<PanelState>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminFaq | null>(null);

  const listQuery = useAdminFaqsQuery({
    search,
    entityType: typeFilter === "all" ? undefined : typeFilter,
    pageNumber: page,
    pageSize: PAGE_SIZE,
  });
  const editId = panel?.mode === "edit" ? panel.faq.id : null;
  const detailQuery = useFaqAllLanguagesQuery(editId);

  const createMutation = useCreateFaq();
  const updateMutation = useUpdateFaq();
  const deleteMutation = useDeleteFaq();

  const pageData = listQuery.data;
  const rawRows = pageData?.items ?? [];
  const rows = useMemo(
    () =>
      typeFilter === "all"
        ? rawRows.filter(
            (r) => !r.entityType || r.entityType === "Website" || r.entityType === "Transfer"
          )
        : rawRows,
    [rawRows, typeFilter]
  );

  // Surface list / detail load failures.
  useEffect(() => {
    if (listQuery.isError) toast.error(extractErrorMessage(listQuery.error));
  }, [listQuery.isError, listQuery.error]);

  useEffect(() => {
    if (detailQuery.isError) {
      toast.error(extractErrorMessage(detailQuery.error));
      setPanel(null);
    }
  }, [detailQuery.isError, detailQuery.error]);

  // If a delete empties the current page, step back one page.
  useEffect(() => {
    if (pageData && pageData.items.length === 0 && page > 1) setPage((p) => p - 1);
  }, [pageData, page]);

  const handleSearch = useCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, []);

  const closePanel = useCallback(() => setPanel(null), []);

  const initialValues: FormValues = useMemo(() => {
    if (panel?.mode === "edit" && detailQuery.data) {
      return {
        entityType: detailQuery.data.entityType || "Website",
        question: detailQuery.data.question,
        answer: detailQuery.data.answer,
        displayOrder: detailQuery.data.displayOrder,
      };
    }
    return {
      entityType: typeFilter === "Transfer" ? "Transfer" : "Website",
      question: emptyLocalized(),
      answer: emptyLocalized(),
      displayOrder: (pageData?.totalCount ?? 0) + 1,
    };
  }, [panel, detailQuery.data, pageData?.totalCount, typeFilter]);

  const formKey =
    panel?.mode === "edit"
      ? `edit-${detailQuery.dataUpdatedAt}`
      : `create-${panel?.mode === "create" ? panel.key : 0}`;

  const handleSubmit = (values: FormValues) => {
    const existingEntityId =
      panel?.mode === "edit" ? detailQuery.data?.entityId ?? null : null;
    const body = toUpsert(values, existingEntityId);
    if (panel?.mode === "edit") {
      updateMutation.mutate({ id: panel.faq.id, body }, { onSuccess: closePanel });
    } else {
      createMutation.mutate(body, { onSuccess: closePanel });
    }
  };

  const isEdit = panel?.mode === "edit";

  return (
    <div className="w-full space-y-6">
      <PageHeader
        title="FAQs"
        description="Manage the frequently asked questions shown on the website."
        actionLabel="Add FAQ"
        onAction={() => setPanel({ mode: "create", key: Date.now() })}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <SearchInput value={search} onChange={handleSearch} placeholder="Search questions..." />
          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value as FaqScopeFilter);
              setPage(1);
            }}
            aria-label="Filter FAQs by scope"
            className="h-10 rounded-xl border border-[#CBD5E1] bg-white px-3 text-xs font-medium text-[#334155] shadow-2xs focus:border-[#0E4A68] focus:outline-none"
          >
            <option value="all">All (Website &amp; Transfer)</option>
            <option value="Website">Website (General)</option>
            <option value="Transfer">Transfer Page</option>
          </select>
        </div>
        {pageData && (
          <p className="flex items-center gap-2 text-xs text-[#64748B]">
            <span className="font-semibold text-[#334155]">{pageData.totalCount}</span> total
            <span className="text-[#CBD5E1]">·</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-0.5 text-xs font-medium text-[#0E4A68] shadow-2xs">
              <span className="relative flex h-3 w-4 shrink-0 overflow-hidden rounded-xs border border-[#CBD5E1]">
                <Image
                  src={LANG_FLAGS.en}
                  alt="English"
                  fill
                  className="object-cover"
                  sizes="16px"
                />
              </span>
              Showing English
            </span>
          </p>
        )}
      </div>

      <DataTable
        columns={FAQ_COLUMNS}
        rows={rows}
        getRowKey={(row) => row.id}
        isLoading={listQuery.isLoading}
        isFetching={listQuery.isFetching}
        emptyTitle={search ? "No FAQs match your search" : "No FAQs yet"}
        emptyDescription={search ? "Try a different keyword." : "Click “Add FAQ” to create the first one."}
        onEdit={(row) => setPanel({ mode: "edit", faq: row })}
        onDelete={(row) => setDeleteTarget(row)}
        pagination={
          pageData
            ? {
                pageNumber: pageData.pageNumber,
                pageSize: pageData.pageSize,
                totalPages: pageData.totalPages,
                totalCount: pageData.totalCount,
                hasPreviousPage: pageData.hasPreviousPage,
                hasNextPage: pageData.hasNextPage,
                onPageChange: setPage,
              }
            : undefined
        }
      />

      <EntityFormPanel
        open={panel !== null}
        onClose={closePanel}
        title={isEdit ? "Edit FAQ" : "Add FAQ"}
        subtitle={
          isEdit
            ? "Update the question and answer in all four languages."
            : "English is required. Other languages are optional."
        }
        icon={isEdit ? <FiEdit3 className="h-5 w-5" /> : <FiPlusCircle className="h-5 w-5" />}
        fields={FAQ_FIELDS}
        initialValues={initialValues}
        formKey={formKey}
        localizedRequirement={isEdit ? "all" : "english"}
        optionalLanguageHint="Leave blank to reuse the English text."
        isLoading={isEdit && detailQuery.isLoading}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        submitLabel={isEdit ? "Save Changes" : "Create FAQ"}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete this FAQ?"
        description={
          <>
            <span className="font-medium text-[#334155]">“{deleteTarget?.question}”</span> will be
            removed in all languages. This can’t be undone.
          </>
        }
        isLoading={deleteMutation.isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() =>
          deleteTarget &&
          deleteMutation.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })
        }
      />
    </div>
  );
}

export default FaqManagerComp;
