"use client";

import React from "react";
import { ShareButton } from "@/components/UserComp/Shared/ShareButton";

interface BlogDetailShareProps {
  title?: string;
  locale?: string;
}

export function BlogDetailShare({ title }: BlogDetailShareProps) {
  return (
    <div className="flex items-center justify-end py-2 sm:py-3">
      <ShareButton title={title} />
    </div>
  );
}

export default BlogDetailShare;
