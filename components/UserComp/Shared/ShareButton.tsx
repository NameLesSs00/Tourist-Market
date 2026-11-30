"use client";

import { FiLink } from "react-icons/fi";
import { toast } from "sonner";

interface ShareButtonProps {
  path: string;
  label: string;
  copiedMessage: string;
  className?: string;
}

export function ShareButton({
  path,
  label,
  copiedMessage,
  className = "",
}: ShareButtonProps) {
  const handleCopyLink = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    const url = new URL(path, window.location.origin).toString();
    try {
      await navigator.clipboard.writeText(url);
      toast.success(copiedMessage);
    } catch {
      toast.error(url);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopyLink}
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg bg-white/95 px-3 text-xs font-semibold text-[#0E4A68] shadow-md transition hover:scale-105 hover:bg-white focus:outline-none focus:ring-4 focus:ring-white/70 active:scale-95 ${className}`}
    >
      <FiLink aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

export default ShareButton;
