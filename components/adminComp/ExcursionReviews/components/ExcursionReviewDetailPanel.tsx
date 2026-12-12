"use client";

import React, { useState } from "react";
import {
  FiCalendar,
  FiCheckCircle,
  FiCompass,
  FiMail,
  FiMessageSquare,
  FiSlash,
  FiStar,
  FiThumbsUp,
  FiTrash2,
  FiUser,
} from "react-icons/fi";
import { SlidePanel } from "@/components/adminComp/Shared/SlidePanel";
import { ReviewReplyEditor } from "@/components/adminComp/Shared/ReviewReplyEditor";
import { ReviewImagePreview } from "@/components/adminComp/Shared/ReviewImagePreview";
import type { ExcursionReviewItem } from "@/models/excursionReview";

interface ExcursionReviewDetailPanelProps {
  review: ExcursionReviewItem | null;
  excursionTitle?: string;
  open: boolean;
  onClose: () => void;
  onTogglePublish: (review: ExcursionReviewItem) => void;
  onDelete: (review: ExcursionReviewItem) => void;
  onReply: (review: ExcursionReviewItem, reply: string) => void;
  isReplySaving?: boolean;
  isActionLoading?: boolean;
}

export function ExcursionReviewDetailPanel({
  review,
  excursionTitle,
  open,
  onClose,
  onTogglePublish,
  onDelete,
  onReply,
  isReplySaving = false,
  isActionLoading = false,
}: ExcursionReviewDetailPanelProps) {
  const [replyDraft, setReplyDraft] = useState<{
    reviewId: string;
    value: string;
  } | null>(null);

  if (!review) return null;
  const reply =
    replyDraft?.reviewId === review.id
      ? replyDraft.value
      : review.ownerReply ?? "";

  const dateStr = review.createdAt
    ? new Date(review.createdAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <SlidePanel
      open={open}
      onClose={onClose}
      title="Excursion Review Details"
      subtitle={`Review by ${review.customerName}`}
      icon={<FiMessageSquare className="h-5 w-5 text-[#0E4A68]" />}
      widthClassName="max-w-xl"
      footer={
        <div className="flex w-full items-center justify-between">
          <button
            type="button"
            onClick={() => onDelete(review)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-2 text-xs font-semibold text-[#B91C1C] hover:bg-[#FEE2E2] transition-colors cursor-pointer"
          >
            <FiTrash2 className="h-4 w-4" /> Delete
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#64748B] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              disabled={isActionLoading}
              onClick={() => onTogglePublish(review)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-[#FFFFFF] shadow-sm transition-all cursor-pointer ${
                review.isPublished ? "bg-[#D97706] hover:bg-[#B45309]" : "bg-[#16A34A] hover:bg-[#15803D]"
              } disabled:opacity-50`}
            >
              {review.isPublished ? <><FiSlash className="h-4 w-4" /> Unpublish Review</> : <><FiCheckCircle className="h-4 w-4" /> Publish Review</>}
            </button>
          </div>
        </div>
      }
    >
      <div className="space-y-5 p-6">
        {/* Status & Rating Banner */}
        <div className="flex items-center justify-between rounded-xl bg-[#F8FAFC] p-4 border border-[#E2E8F0]">
          <div>
            <p className="text-xs font-medium text-[#64748B]">Rating</p>
            <div className="mt-1 flex items-center gap-1 text-[#F59E0B]">
              {[1, 2, 3, 4, 5].map((star) => (
                <FiStar
                  key={star}
                  className={`h-5 w-5 ${star <= review.rating ? "fill-[#F59E0B] text-[#F59E0B]" : "text-[#CBD5E1]"}`}
                />
              ))}
              <span className="ml-1 text-sm font-bold text-[#083952]">{review.rating} of 5</span>
            </div>
          </div>

          <div className="text-right">
            <p className="text-xs font-medium text-[#64748B]">Publication</p>
            <span
              className={`mt-1 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                review.isPublished ? "bg-[#DCFCE7] text-[#15803D]" : "bg-[#FEF3C7] text-[#B45309]"
              }`}
            >
              {review.isPublished ? "Published" : "Pending Moderation"}
            </span>
          </div>
        </div>

        {/* Associated Excursion */}
        <div className="rounded-xl border border-[#E2E8F0] p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">Associated Excursion</p>
          <div className="mt-2 flex items-center gap-2">
            <FiCompass className="h-4 w-4 text-[#0E4A68]" />
            <span className="font-semibold text-[#083952]">{review.excursionName || excursionTitle || "Private Excursion"}</span>
          </div>
        </div>

        {/* Customer Review Title & Comment */}
        <div className="min-w-0 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 space-y-2 [overflow-wrap:anywhere]">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">Customer Review</p>
          {review.title && (
            <h4 className="min-w-0 break-words text-sm font-semibold text-[#083952]">{review.title}</h4>
          )}
          <blockquote className="min-w-0 break-words text-sm leading-relaxed text-[#334155] italic whitespace-pre-wrap [overflow-wrap:anywhere]">
            &ldquo;{review.comment}&rdquo;
          </blockquote>
        </div>
        <ReviewImagePreview imageUrl={review.imageUrl} />

        {/* Customer Details */}
        <div className="rounded-xl border border-[#E2E8F0] p-4 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">Customer Details</p>
          <div className="flex items-center gap-2 text-sm text-[#334155]">
            <FiUser className="h-4 w-4 text-[#64748B]" />
            <span>{review.customerName}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#334155]">
            <FiMail className="h-4 w-4 text-[#64748B]" />
            <a href={`mailto:${review.customerEmail}`} className="text-[#0E4A68] hover:underline">{review.customerEmail}</a>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#64748B]">
            <div className="flex items-center gap-1.5">
              <FiThumbsUp className="h-3.5 w-3.5 text-[#94A3B8]" />
              <span>{review.helpfulCount} helpful</span>
            </div>
            {dateStr && (
              <div className="flex items-center gap-1.5">
                <FiCalendar className="h-3.5 w-3.5 text-[#94A3B8]" />
                <span>{dateStr}</span>
              </div>
            )}
          </div>

        </div>
        <ReviewReplyEditor
          value={reply}
          onChange={(value) => setReplyDraft({ reviewId: review.id, value })}
          onSave={() => onReply(review, reply.trim())}
          isSaving={isReplySaving}
        />
      </div>
    </SlidePanel>
  );
}
