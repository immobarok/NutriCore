"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      <button
        onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
        disabled={currentPage === 1}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1a3c1a]/10 text-[#1a3c1a] transition-all hover:bg-[#1a3c1a] hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#1a3c1a]"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <div className="flex items-center gap-1">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-all ${
              currentPage === page
                ? "bg-[#1a3c1a] text-white"
                : "text-[#1a3c1a] hover:bg-[#1a3c1a]/5"
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
        disabled={currentPage === totalPages}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1a3c1a]/10 text-[#1a3c1a] transition-all hover:bg-[#1a3c1a] hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#1a3c1a]"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
