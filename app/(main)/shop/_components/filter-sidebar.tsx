"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FilterSidebarProps {
  filters: {
    categories: string[];
    concerns: string[];
    types: string[];
  };
  productCount: number;
}

export function FilterSidebar({ filters, productCount }: FilterSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [expandedSections, setExpandedSections] = useState<string[]>(["category", "concern", "type"]);

  const toggleSection = useCallback((section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  }, []);

  const toggleConcern = useCallback((concern: string) => {
    setSelectedConcerns((prev) =>
      prev.includes(concern) ? prev.filter((c) => c !== concern) : [...prev, concern]
    );
  }, []);

  const toggleType = useCallback((type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  }, []);

  const clearAll = useCallback(() => {
    setActiveCategory("All");
    setSelectedConcerns([]);
    setSelectedTypes([]);
  }, []);

  const activeFilterCount = selectedConcerns.length + selectedTypes.length + (activeCategory !== "All" ? 1 : 0);

  const FilterContent = () => (
    <div className="space-y-2">
      {/* Header with clear */}
      {activeFilterCount > 0 && (
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#1a3c1a]/8">
          <span className="text-xs font-medium text-[#1a3c1a]/50">
            {activeFilterCount} active
          </span>
          <button
            onClick={clearAll}
            className="text-xs font-semibold text-[#1a3c1a] hover:text-[#d4f291] transition-colors uppercase tracking-wider"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Categories */}
      <div className="pb-2">
        <button
          onClick={() => toggleSection("category")}
          className="flex items-center justify-between w-full py-3 group"
        >
          <span className="text-[11px] font-bold text-[#1a3c1a] uppercase tracking-[0.15em]">
            Category
          </span>
          <motion.div
            animate={{ rotate: expandedSections.includes("category") ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-[#1a3c1a]/30 group-hover:text-[#1a3c1a]/60 transition-colors"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </button>
        <AnimatePresence initial={false}>
          {expandedSections.includes("category") && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-0.5 pb-4">
                {filters.categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative flex items-center w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all duration-200 group ${
                      activeCategory === cat
                        ? "bg-[#1a3c1a] text-white font-medium shadow-sm"
                        : "text-[#1a3c1a]/60 hover:bg-[#1a3c1a]/[0.03] hover:text-[#1a3c1a]"
                    }`}
                  >
                    {activeCategory === cat && (
                      <motion.div
                        layoutId="activeCategory"
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-[#d4f291] rounded-full"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span>{cat}</span>
                    {activeCategory === cat && (
                      <Check className="ml-auto w-3.5 h-3.5 opacity-60" />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="h-px bg-[#1a3c1a]/8" />

      {/* Health Concerns */}
      <div className="pb-2">
        <button
          onClick={() => toggleSection("concern")}
          className="flex items-center justify-between w-full py-3 group"
        >
          <span className="text-[11px] font-bold text-[#1a3c1a] uppercase tracking-[0.15em]">
            Health Concern
          </span>
          <div className="flex items-center gap-2">
            {selectedConcerns.length > 0 && (
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#d4f291] text-[10px] font-bold text-[#1a3c1a] px-1.5">
                {selectedConcerns.length}
              </span>
            )}
            <motion.div
              animate={{ rotate: expandedSections.includes("concern") ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="text-[#1a3c1a]/30 group-hover:text-[#1a3c1a]/60 transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </div>
        </button>
        <AnimatePresence initial={false}>
          {expandedSections.includes("concern") && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-2 pb-4">
                {filters.concerns.map((concern) => {
                  const isSelected = selectedConcerns.includes(concern);
                  return (
                    <button
                      key={concern}
                      onClick={() => toggleConcern(concern)}
                      className={`relative px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 border ${
                        isSelected
                          ? "bg-[#1a3c1a] border-[#1a3c1a] text-white shadow-sm"
                          : "bg-transparent border-[#1a3c1a]/10 text-[#1a3c1a]/60 hover:border-[#1a3c1a]/30 hover:text-[#1a3c1a]"
                      }`}
                    >
                      {concern}
                      {isSelected && (
                        <motion.span
                          layoutId={`concern-${concern}`}
                          className="absolute inset-0 rounded-full border border-[#d4f291]/50"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="h-px bg-[#1a3c1a]/8" />

      {/* Product Type */}
      <div className="pb-2">
        <button
          onClick={() => toggleSection("type")}
          className="flex items-center justify-between w-full py-3 group"
        >
          <span className="text-[11px] font-bold text-[#1a3c1a] uppercase tracking-[0.15em]">
            Format
          </span>
          <div className="flex items-center gap-2">
            {selectedTypes.length > 0 && (
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#d4f291] text-[10px] font-bold text-[#1a3c1a] px-1.5">
                {selectedTypes.length}
              </span>
            )}
            <motion.div
              animate={{ rotate: expandedSections.includes("type") ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="text-[#1a3c1a]/30 group-hover:text-[#1a3c1a]/60 transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </div>
        </button>
        <AnimatePresence initial={false}>
          {expandedSections.includes("type") && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-1 pb-4">
                {filters.types.map((type) => {
                  const isSelected = selectedTypes.includes(type);
                  return (
                    <label
                      key={type}
                      onClick={() => toggleType(type)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 group ${
                        isSelected
                          ? "bg-[#1a3c1a]/[0.03]"
                          : "hover:bg-[#1a3c1a]/[0.02]"
                      }`}
                    >
                      <div
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-200 ${
                          isSelected
                            ? "bg-[#1a3c1a] border-[#1a3c1a]"
                            : "border-[#1a3c1a]/15 group-hover:border-[#1a3c1a]/30"
                        }`}
                      >
                        <AnimatePresence>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                              transition={{ type: "spring", stiffness: 400, damping: 25 }}
                            >
                              <Check className="w-3 h-3 text-[#d4f291]" strokeWidth={3} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                      <span
                        className={`text-sm transition-colors ${
                          isSelected
                            ? "text-[#1a3c1a] font-medium"
                            : "text-[#1a3c1a]/50 group-hover:text-[#1a3c1a]/80"
                        }`}
                      >
                        {type}
                      </span>
                    </label>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden flex items-center justify-between mb-8">
        <div>
          <h2 className="text-lg font-semibold text-[#1a3c1a]">Products</h2>
          <p className="text-sm text-[#1a3c1a]/40 mt-0.5">{productCount} results</p>
        </div>
        <Button
          variant="outline"
          onClick={() => setMobileOpen(true)}
          className={`rounded-full border-[#1a3c1a]/15 text-[#1a3c1a] hover:bg-[#1a3c1a] hover:text-white transition-all duration-300 ${
            activeFilterCount > 0 ? "pr-3" : ""
          }`}
        >
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          Filters
          {activeFilterCount > 0 && (
            <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#d4f291] text-[10px] font-bold text-[#1a3c1a]">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#1a3c1a]/20 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed left-0 top-0 bottom-0 w-[88%] max-w-[360px] bg-[#fafaf8] z-50 overflow-y-auto lg:hidden"
            >
              <div className="sticky top-0 z-10 bg-[#fafaf8]/80 backdrop-blur-xl border-b border-[#1a3c1a]/8 px-6 py-4 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#1a3c1a] uppercase tracking-[0.15em]">
                    Filters
                  </h3>
                  <p className="text-xs text-[#1a3c1a]/40 mt-0.5">{productCount} products</p>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 rounded-full bg-[#1a3c1a]/5 hover:bg-[#1a3c1a]/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-[#1a3c1a]" />
                </button>
              </div>
              <div className="p-6">
                <FilterContent />
              </div>
              <div className="sticky bottom-0 p-4 bg-[#fafaf8]/80 backdrop-blur-xl border-t border-[#1a3c1a]/8 lg:hidden">
                <Button
                  onClick={() => setMobileOpen(false)}
                  className="w-full bg-[#1a3c1a] hover:bg-[#142e14] text-white rounded-full py-6 text-sm font-semibold"
                >
                  Show {productCount} results
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-28">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[11px] font-bold text-[#1a3c1a] uppercase tracking-[0.15em]">
              Filters
            </h3>
            <span className="text-[11px] text-[#1a3c1a]/40 font-medium">
              {productCount} items
            </span>
          </div>
          <FilterContent />
        </div>
      </aside>
    </>
  );
}