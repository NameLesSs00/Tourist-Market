"use client";

import { FiLink } from "react-icons/fi";
import { toast } from "sonner";

interface CopyLinkButtonProps {
  label: string;
  copiedMessage: string;
  errorMessage?: string;
}

export function CopyLinkButton({
  label,
  copiedMessage,
  errorMessage = "Unable to copy the link.",
}: CopyLinkButtonProps) {
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success(copiedMessage);
    } catch {
      toast.error(errorMessage);
    }
  };

  return (
    <button
      type="button"
      onClick={copyLink}
      className="inline-flex items-center gap-2 rounded-lg border border-[#0E4A68]/25 bg-white px-3.5 py-2 text-sm font-semibold text-[#0E4A68] transition-colors hover:border-[#0E4A68] hover:bg-[#0E4A68] hover:text-white focus:outline-none focus:ring-4 focus:ring-[#0E4A68]/20 active:scale-[0.98]"
    >
      <FiLink aria-hidden="true" className="h-4 w-4" />
      {label}
    </button>
  );
}

export default CopyLinkButton;
