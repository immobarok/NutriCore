"use client";

import { Search, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface ReviewFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeTopics: string[];
  onTopicToggle: (topic: string) => void;
  topics: string[];
  sortBy: string;
  onSortChange: (value: string) => void;
}

export default function ReviewFilters({
  searchQuery,
  onSearchChange,
  activeTopics,
  onTopicToggle,
  topics,
  sortBy,
  onSortChange,
}: ReviewFiltersProps) {
  return (
    <div className="mb-6">
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input
          type="text"
          placeholder="Search reviews"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-10 rounded-lg border-gray-200 pl-9 text-sm placeholder:text-gray-400 focus:visible:ring-0 focus-visible:ring-opacity-50"
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium text-gray-500">
            Popular topics
          </span>
          {topics.map((topic) => (
            <Badge
              key={topic}
              variant={activeTopics.includes(topic) ? "default" : "outline"}
              onClick={() => onTopicToggle(topic)}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs capitalize transition-all ${
                activeTopics.includes(topic)
                  ? "border-[#1a2e1a] bg-[#1a2e1a] text-white hover:bg-[#1a2e1a]/90"
                  : "border-gray-300 bg-white text-[#1a2e1a] hover:border-[#1a2e1a] hover:bg-gray-50"
              }`}
            >
              {topic}
            </Badge>
          ))}
          <button className="text-xs font-medium text-[#1a2e1a] underline underline-offset-2 hover:no-underline">
            Show more
          </button>
        </div>

        <div className="relative">
          <button
            onClick={() =>
              onSortChange(
                sortBy === "Highest rating" ? "Newest" : "Highest rating",
              )
            }
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-[#1a2e1a]"
          >
            Sort by:{" "}
            <span className="font-medium text-[#1a2e1a]">{sortBy}</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
