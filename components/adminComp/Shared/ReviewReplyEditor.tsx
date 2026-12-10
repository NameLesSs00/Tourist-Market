"use client";

import { FiSend } from "react-icons/fi";

interface ReviewReplyEditorProps {
  value: string;
  onChange: (value: string) => void;
  onSave: () => void;
  isSaving: boolean;
}

export function ReviewReplyEditor({
  value,
  onChange,
  onSave,
  isSaving,
}: ReviewReplyEditorProps) {
  const hasSavedReply = Boolean(value.trim());

  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
      <label
        htmlFor="admin-review-reply"
        className="text-xs font-semibold uppercase tracking-wider text-[#64748B]"
      >
        Public business reply
      </label>
      <textarea
        id="admin-review-reply"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        maxLength={2000}
        placeholder="Write a reply that will appear with this review on the website."
        className="mt-3 w-full resize-y rounded-xl border border-[#CBD5E1] px-3 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E4A68] focus:ring-2 focus:ring-[#0E4A6833]"
      />
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-xs text-[#64748B]">{value.length}/2000</span>
        <button
          type="button"
          onClick={onSave}
          disabled={isSaving || !value.trim() || value.length > 2000}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0E4A68] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#093247] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FiSend className="h-3.5 w-3.5" />
          {isSaving
            ? "Saving..."
            : hasSavedReply
              ? "Update reply"
              : "Publish reply"}
        </button>
      </div>
    </section>
  );
}
