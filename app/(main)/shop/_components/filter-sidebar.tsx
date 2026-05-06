"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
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
  const [expandedSections, setExpandedSections] = useState<string[]>(["category", "concern"]);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <button
          onClick={() => toggleSection("category")}
          className="flex items-center justify-between w-full text-sm font-semibold text-[#1a3c1a] mb-4 uppercase tracking-wider"
        >
          Category
          <motion.div
            animate={{ rotate: expandedSections.includes("category") ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </button>
        <AnimatePresence>
          {expandedSections.includes("category") && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-2">
                {filters.categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                      activeCategory === cat
                        ? "bg-[#1a3c1a] text-white font-medium"
                        : "text-[#1a3c1a]/70 hover:bg-[#1a3c1a]/5 hover:text-[#1a3c1a]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Health Concerns */}
      <div>
        <button
          onClick={() => toggleSection("concern")}
          className="flex items-center justify-between w-full text-sm font-semibold text-[#1a3c1a] mb-4 uppercase tracking-wider"
        >
          Health Concern
          <motion.div
            animate={{ rotate: expandedSections.includes("concern") ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </button>
        <AnimatePresence>
          {expandedSections.includes("concern") && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-2">
                {filters.concerns.map((concern) => (
                  <button
                    key={concern}
                    className="px-3 py-1.5 rounded-full border border-[#1a3c1a]/15 text-xs text-[#1a3c1a]/70 hover:border-[#1a3c1a]/40 hover:text-[#1a3c1a] transition-all"
                  >
                    {concern}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Product Type */}
      <div>
        <button
          onClick={() => toggleSection("type")}
          className="flex items-center justify-between w-full text-sm font-semibold text-[#1a3c1a] mb-4 uppercase tracking-wider"
        >
          Format
          <motion.div
            animate={{ rotate: expandedSections.includes("type") ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </button>
        <AnimatePresence>
          {expandedSections.includes("type") && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-2">
                {filters.types.map((type) => (
                  <label
                    key={type}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#1a3c1a]/5 cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-[#1a3c1a]/20 text-[#1a3c1a] focus:ring-[#1a3c1a]"
                    />
                    <span className="text-sm text-[#1a3c1a]/70">{type}</span>
                  </label>
                ))}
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
      <div className="lg:hidden flex items-center justify-between mb-6">
        <span className="text-sm text-[#1a3c1a]/60">{productCount} products</span>
        <Button
          variant="outline"
          onClick={() => setMobileOpen(true)}
          className="rounded-full border-[#1a3c1a]/20 text-[#1a3c1a]"
        >
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          Filters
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
              className="fixed inset-0 bg-black/30 z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-[85%] max-w-sm bg-[#fafaf8] z-50 p-6 overflow-y-auto lg:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-semibold text-[#1a3c1a]">Filters</h3>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-10 h-10 rounded-full bg-[#1a3c1a]/5 flex items-center justify-center"
                >
                  <X className="w-5 h-5 text-[#1a3c1a]" />
                </button>
              </div>
              <FilterContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-24">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-semibold text-[#1a3c1a] uppercase tracking-wider">
              Filters
            </h3>
            <span className="text-xs text-[#1a3c1a]/50">{productCount} items</span>
          </div>
          <FilterContent />
        </div>
      </aside>
    </>
  );
}