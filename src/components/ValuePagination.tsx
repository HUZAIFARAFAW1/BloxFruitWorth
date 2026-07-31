'use client';

interface ValuePaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  hasMore: boolean;
  onLoadMore: () => void;
  totalCount: number;
  visibleCount: number;
}

export default function ValuePagination({
  currentPage,
  totalPages,
  onPageChange,
  hasMore,
  onLoadMore,
  totalCount,
  visibleCount,
}: ValuePaginationProps) {
  const getPageNumbers = () => {
    const pages: (number | "...")[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="mt-8 flex flex-col items-center gap-6">
      {hasMore && (
        <button
          onClick={onLoadMore}
          className="px-10 py-4 bg-white/5 hover:bg-white/10 text-on-surface text-sm font-medium rounded-xl transition-all border border-white/5 group flex items-center gap-2 cursor-pointer min-h-12"
        >
          <span>Load More Fruits</span>
          <span className="material-symbols-outlined text-[18px] group-hover:rotate-180 transition-transform duration-500" aria-hidden="true">keyboard_arrow_down</span>
        </button>
      )}
      <p className="text-xs text-on-surface-variant/40 font-medium tracking-wide">
        Showing {visibleCount} of {totalCount} fruits
      </p>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          aria-label="Go to previous page"
          className="w-11 h-11 flex items-center justify-center rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <span className="material-symbols-outlined" aria-hidden="true">chevron_left</span>
        </button>
        <div className="flex items-center gap-1">
          {getPageNumbers().map((page, idx) =>
            page === "..." ? (
              <span key={`ellipsis-${idx}`} className="text-on-surface-variant px-2 text-sm" aria-hidden="true">...</span>
            ) : (
              <button
                key={page}
                onClick={() => onPageChange(page as number)}
                aria-label={`Go to page ${page}`}
                aria-current={currentPage === page ? "page" : undefined}
                className={`w-11 h-11 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                  currentPage === page
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-high text-on-surface hover:bg-surface-variant"
                }`}
              >
                {page}
              </button>
            )
          )}
        </div>
        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          aria-label="Go to next page"
          className="w-11 h-11 flex items-center justify-center rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
        </button>
      </div>
    </div>
  );
}
