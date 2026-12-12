"use client";

import Image from "next/image";
import { usePublicContactSettings } from "@/features/siteSettings/usePublicContactSettings";

interface AdminReviewReplyProps {
  reply?: string | null;
  repliedAt?: string | null;
}

export function AdminReviewReply({ reply, repliedAt }: AdminReviewReplyProps) {
  const { brandName } = usePublicContactSettings();
  if (!reply?.trim()) return null;

  const formattedDate = repliedAt
    ? new Date(repliedAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <div className="mt-4 rounded-xl border border-[#0E4A681A] bg-[#F8FAFC] p-4">
      <div className="flex items-center gap-2.5">
        <Image
          src="/icon.svg"
          alt={brandName}
          width={28}
          height={28}
          className="h-7 w-7 rounded-full"
        />
        <div>
          <p className="text-xs font-semibold text-[#083952]">
            {brandName} Admin
          </p>
          {formattedDate && (
            <time
              dateTime={repliedAt ?? undefined}
              className="text-[11px] text-[#64748B]"
            >
              {formattedDate}
            </time>
          )}
        </div>
      </div>
      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#334155]">
        {reply}
      </p>
    </div>
  );
}
