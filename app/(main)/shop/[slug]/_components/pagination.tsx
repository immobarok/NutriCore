"use client";

import { ChevronDown } from "lucide-react";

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
    <div className="mt-8 flex items-center justify-center gap-1">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-all ${
            currentPage === page
              ? "bg-[#1a2e1a] text-white"
              : "text-[#1a2e1a] hover:bg-gray-100"
          }`}
        >
          {page}
        </button>
      ))}
      <button
        onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
        className="flex h-8 w-8 items-center justify-center rounded-full text-[#1a2e1a] transition-all hover:bg-gray-100"
      >
        <ChevronDown className="h-4 w-4 -rotate-90" />
      </button>
    </div>
  );
}
