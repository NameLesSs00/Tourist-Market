"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FiEdit2, FiHelpCircle, FiLoader, FiPlus, FiTrash2 } from "react-icons/fi";
import { ConfirmDialog, emptyLocalized } from "@/components/adminComp/Shared";
import { SlidePanel } from "@/components/adminComp/Shared/SlidePanel";
import {
  useAdminFaqsQuery,
  useCreateFaq,
  useDeleteFaq,
  useFaqAllLanguagesQuery,
  useUpdateFaq,
} from "@/features/faq/useFaqAdmin";
import { LANG_FLAGS, LANG_LABELS, LANGS, type LangCode, type LocalizedText } from "@/models/localization";
import type { AdminFaq, FaqEntityType } from "@/models/faq";

export interface EntityFaqTarget {
  id: string;
  title: string;
}

interface EntityFaqsPanelProps {
  open: boolean;
  onClose: () => void;
  entityType: Extract<FaqEntityType, "SubService" | "Product">;
  target: EntityFaqTarget | null;
}

export function EntityFaqsPanel({
  open,
  onClose,
  entityType,
  target,
}: EntityFaqsPanelProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingFaqId, setEditingFaqId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminFaq | null>(null);
  const [selectedLang, setSelectedLang] = useState<LangCode>("en");

  const [question, setQuestion] = useState<LocalizedText>(emptyLocalized());
  const [answer, setAnswer] = useState<LocalizedText>(emptyLocalized());
  const [displayOrder, setDisplayOrder] = useState<number>(1);
  const [isActive, setIsActive] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const faqsQuery = useAdminFaqsQuery(
    {
      language: selectedLang,
      entityType,
      entityId: target?.id,
      pageNumber: 1,
      pageSize: 50,
    },
    { enabled: open && Boolean(target?.id) }
  );

  const detailQuery = useFaqAllLanguagesQuery(editingFaqId);
  const createMutation = useCreateFaq();
  const updateMutation = useUpdateFaq();
  const deleteMutation = useDeleteFaq();

  const faqs = [...(faqsQuery.data?.items ?? [])].sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
  );

  useEffect(() => {
    setShowForm(false);
    setEditingFaqId(null);
    setQuestion(emptyLocalized());
    setAnswer(emptyLocalized());
    setErrorMsg("");
  }, [open, target?.id]);

  useEffect(() => {
    if (editingFaqId && detailQuery.data) {
      setQuestion(detailQuery.data.question || emptyLocalized());
      setAnswer(detailQuery.data.answer || emptyLocalized());
      setDisplayOrder(detailQuery.data.displayOrder ?? 1);
      setIsActive(detailQuery.data.isActive ?? true);
      setErrorMsg("");
    }
  }, [editingFaqId, detailQuery.data]);

  const handleOpenCreate = () => {
    setEditingFaqId(null);
    setQuestion(emptyLocalized());
    setAnswer(emptyLocalized());
    setDisplayOrder(faqs.length + 1);
    setIsActive(true);
    setErrorMsg("");
    setShowForm(true);
  };

  const handleOpenEdit = (faq: AdminFaq) => {
    setEditingFaqId(faq.id);
    setErrorMsg("");
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingFaqId(null);
    setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!target) return;
    if (!question.en?.trim() || !answer.en?.trim()) {
      setErrorMsg("English question and answer are required.");
      return;
    }

    const body = {
      entityType,
      entityId: target.id,
      question,
      answer,
      displayOrder: Number(displayOrder) || 0,
      isActive,
    };

    if (editingFaqId) {
      await updateMutation.mutateAsync({ id: editingFaqId, body });
    } else {
      await createMutation.mutateAsync(body);
    }
    handleCloseForm();
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <SlidePanel
      open={open}
      onClose={onClose}
      title={target ? `FAQs — ${target.title}` : "Manage FAQs"}
      subtitle={`Create, edit, and order ${entityType === "SubService" ? "sub-service" : "product"} FAQs in all four languages`}
      icon={<FiHelpCircle className="h-5 w-5" />}
      widthClassName="max-w-2xl"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-[#475569] mr-1">Language:</span>
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setSelectedLang(l)}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                  selectedLang === l
                    ? "bg-[#0E4A68] text-white"
                    : "bg-white text-[#475569] border border-[#E2E8F0] hover:bg-[#F1F5F9]"
                }`}
              >
                <span className="relative h-3 w-4 overflow-hidden rounded-xs">
                  <Image src={LANG_FLAGS[l]} alt={LANG_LABELS[l]} fill className="object-cover" sizes="16px" />
                </span>
                <span className="uppercase">{l}</span>
              </button>
            ))}
          </div>

          {!showForm && (
            <button
              type="button"
              onClick={handleOpenCreate}
              className="flex items-center gap-1.5 rounded-lg bg-[#0E4A68] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#093247] cursor-pointer"
            >
              <FiPlus className="h-3.5 w-3.5" /> Add FAQ
            </button>
          )}
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-xl border border-[#0E4A6830] bg-[#FFFFFF] p-4 shadow-sm"
          >
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2">
              <div>
                <h4 className="text-sm font-bold text-[#083952]">
                  {editingFaqId ? "Edit FAQ" : "Add New FAQ"}
                </h4>
                <p className="text-[11px] text-[#64748B]">
                  English is required. Optional languages fall back to English if left blank.
                </p>
              </div>
            </div>

            {editingFaqId && detailQuery.isLoading ? (
              <div className="flex h-32 items-center justify-center">
                <FiLoader className="h-5 w-5 animate-spin text-[#0E4A68]" />
              </div>
            ) : (
              <>
                <fieldset className="space-y-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  <legend className="px-1 text-xs font-bold text-[#083952]">
                    Question (All Languages)
                  </legend>
                  {LANGS.map((lang) => (
                    <div key={`entity-faq-q-${lang}`} className="space-y-1">
                      <label className="flex items-center gap-1.5 text-xs font-semibold text-[#334155]">
                        <span className="relative flex h-3.5 w-5 shrink-0 overflow-hidden rounded-xs border border-[#CBD5E1]">
                          <Image src={LANG_FLAGS[lang]} alt={LANG_LABELS[lang]} fill className="object-cover" sizes="20px" />
                        </span>
                        <span className="rounded-md bg-[#0E4A68] px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-white">
                          {lang}
                        </span>
                        <span>{LANG_LABELS[lang]}</span>
                        {lang === "en" ? (
                          <span className="text-[#DC2626]">*</span>
                        ) : (
                          <span className="text-[10px] font-normal text-[#94A3B8]">(optional)</span>
                        )}
                      </label>
                      <input
                        type="text"
                        value={question[lang] || ""}
                        onChange={(e) =>
                          setQuestion((prev) => ({ ...prev, [lang]: e.target.value }))
                        }
                        placeholder={`Enter question in ${LANG_LABELS[lang]}...`}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0E4A68] focus:outline-none"
                      />
                    </div>
                  ))}
                </fieldset>

                <fieldset className="space-y-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  <legend className="px-1 text-xs font-bold text-[#083952]">
                    Answer (All Languages)
                  </legend>
                  {LANGS.map((lang) => (
                    <div key={`entity-faq-a-${lang}`} className="space-y-1">
                      <label className="flex items-center gap-1.5 text-xs font-semibold text-[#334155]">
                        <span className="relative flex h-3.5 w-5 shrink-0 overflow-hidden rounded-xs border border-[#CBD5E1]">
                          <Image src={LANG_FLAGS[lang]} alt={LANG_LABELS[lang]} fill className="object-cover" sizes="20px" />
                        </span>
                        <span className="rounded-md bg-[#0E4A68] px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-white">
                          {lang}
                        </span>
                        <span>{LANG_LABELS[lang]}</span>
                        {lang === "en" ? (
                          <span className="text-[#DC2626]">*</span>
                        ) : (
                          <span className="text-[10px] font-normal text-[#94A3B8]">(optional)</span>
                        )}
                      </label>
                      <textarea
                        rows={3}
                        value={answer[lang] || ""}
                        onChange={(e) =>
                          setAnswer((prev) => ({ ...prev, [lang]: e.target.value }))
                        }
                        placeholder={`Enter answer in ${LANG_LABELS[lang]}...`}
                        className="w-full resize-y rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0E4A68] focus:outline-none"
                      />
                    </div>
                  ))}
                </fieldset>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-[#334155]">
                      Display Order
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={displayOrder}
                      onChange={(e) => setDisplayOrder(parseInt(e.target.value, 10) || 0)}
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0E4A68] focus:outline-none"
                    />
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-[#334155] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isActive}
                        onChange={(e) => setIsActive(e.target.checked)}
                        className="h-4 w-4 rounded border-[#CBD5E1] text-[#0E4A68]"
                      />
                      Active (visible on page)
                    </label>
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-[#DC2626]">{errorMsg}</p>
                )}

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#F1F5F9]">
                  <button
                    type="button"
                    onClick={handleCloseForm}
                    className="rounded-xl border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#475569] hover:bg-[#F8FAFC] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0E4A68] px-4 py-2 text-xs font-semibold text-white hover:bg-[#093247] disabled:opacity-60 cursor-pointer"
                  >
                    {isSaving && <FiLoader className="h-3.5 w-3.5 animate-spin" />}
                    {editingFaqId ? "Save Changes" : "Create FAQ"}
                  </button>
                </div>
              </>
            )}
          </form>
        )}

        {faqsQuery.isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <FiLoader className="h-6 w-6 animate-spin text-[#0E4A68]" />
          </div>
        ) : faqs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] py-12 text-center">
            <FiHelpCircle className="mx-auto h-8 w-8 text-[#94A3B8]" />
            <p className="mt-2 text-sm font-medium text-[#475569]">No FAQs added yet</p>
            <p className="text-xs text-[#64748B]">
              Click &ldquo;Add FAQ&rdquo; to attach questions specifically for this item.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-2xs transition hover:border-[#0E4A6840]"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[#0E4A6812] px-2 py-0.5 text-[10px] font-bold text-[#0E4A68]">
                      #{faq.displayOrder}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        faq.isActive !== false
                          ? "bg-[#ECFDF5] text-[#059669]"
                          : "bg-[#F1F5F9] text-[#64748B]"
                      }`}
                    >
                      {faq.isActive !== false ? "Active" : "Hidden"}
                    </span>
                    <h5 className="truncate text-sm font-bold text-[#083952]">{faq.question}</h5>
                  </div>
                  <p className="mt-1.5 text-xs text-[#475569] whitespace-pre-line">{faq.answer}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(faq)}
                    className="rounded-lg border border-[#E2E8F0] p-1.5 text-[#0E4A68] hover:bg-[#0E4A680D] cursor-pointer"
                    title="Edit FAQ"
                  >
                    <FiEdit2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(faq)}
                    className="rounded-lg border border-[#FEE2E2] p-1.5 text-[#DC2626] hover:bg-[#FEF2F2] cursor-pointer"
                    title="Delete FAQ"
                  >
                    <FiTrash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete FAQ"
        description={`Delete "${deleteTarget?.question}" in all languages?`}
        confirmLabel="Delete"
        isLoading={deleteMutation.isPending}
        onConfirm={async () => {
          if (deleteTarget) {
            await deleteMutation.mutateAsync(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </SlidePanel>
  );
}

export default EntityFaqsPanel;
