"use client";

import React, { useMemo } from "react";
import { useRouter } from "next/navigation";
import { FiX } from "react-icons/fi";
import { useClientBlogsQuery } from "@/features/blogs/useClientBlogs";
import { paginatedHref } from "@/shared/utils/contentUrl";
import {
  BlogsHero,
  BlogsGrid,
  BlogsPagination,
} from "../components";

interface BlogsSectionProps {
  locale?: string;
  /** the page the URL asks for: `?page=N`, page 1 when the query is absent */
  initialPage?: number;
  initialSearch?: string;
}

export function BlogsSection({
  locale = "en",
  initialPage = 1,
  initialSearch = "",
}: BlogsSectionProps) {
  const router = useRouter();

  // The URL is the only page state this archive keeps. There is no local counter
  // that could drift away from the address bar, which is what makes /Blogs?page=2
  // a page a crawler can reach, canonicalise and index on its own.
  const currentPage = initialPage;

  const { data, isLoading, isFetching } = useClientBlogsQuery(
    {
      pageNumber: currentPage,
      pageSize: 12,
      ...(initialSearch ? { search: initialSearch } : {}),
    },
    locale
  );

  const filteredBlogs = useMemo(() => {
    const items = data?.items ?? [];
    const q = initialSearch.trim().toLowerCase();
    if (!q) return items;
    return items.filter((b) =>
      [b.title, b.description].filter(Boolean).join(" ").toLowerCase().includes(q)
    );
  }, [data?.items, initialSearch]);

  const handleClearSearch = () => {
    router.replace(`/${locale}/Blogs`, { scroll: false });
  };

  const handlePageChange = (newPage: number) => {
    router.push(paginatedHref(locale, "/Blogs", newPage), { scroll: false });

    // Smooth scroll to top of blogs content
    if (typeof window !== "undefined") {
      const blogsContent = document.getElementById("blogs-content");
      if (blogsContent) {
        blogsContent.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const paginationMeta = data
    ? {
        currentPage: data.pageNumber,
        totalPages: data.totalPages,
        totalItems: data.totalCount,
        itemsPerPage: data.pageSize,
        hasNextPage: data.hasNextPage,
        hasPrevPage: data.hasPreviousPage,
      }
    : null;

  return (
    <div className="relative w-full bg-[#FFF4E5] min-h-screen">
      {/* 1. Hero Section */}
      <BlogsHero locale={locale} />

      {/* 2. Main Body Content (Grid + Pagination) */}
      <div
        id="blogs-content"
        className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-10 sm:pt-14 pb-16 sm:pb-24"
      >
        {initialSearch && (
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0E4A6826] bg-white px-4 py-1.5 text-xs sm:text-sm font-medium text-[#083952] shadow-2xs">
              <span>
                Showing {filteredBlogs.length}{" "}
                {filteredBlogs.length === 1 ? "guide" : "guides"} for{" "}
                <strong className="font-semibold text-[#0E4A68]">
                  &ldquo;{initialSearch}&rdquo;
                </strong>
              </span>
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label="Clear search filter"
                className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0E4A6810] text-[#0E4A68] hover:bg-[#0E4A6820] cursor-pointer"
              >
                <FiX className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Blog Cards 3-Column Responsive Grid */}
        <BlogsGrid
          blogs={filteredBlogs}
          // a page change refetches through the URL, so the grid keeps showing its
          // skeleton for as long as the new page is on its way
          isLoading={isLoading || isFetching}
          locale={locale}
        />

        {/* Dynamic Backend-Ready Pagination */}
        {paginationMeta && paginationMeta.totalPages > 1 && (
          <BlogsPagination
            meta={paginationMeta}
            onPageChange={handlePageChange}
            locale={locale}
          />
        )}
      </div>
    </div>
  );
}

export default BlogsSection;
