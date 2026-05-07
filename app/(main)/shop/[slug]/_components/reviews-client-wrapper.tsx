"use client";

import { useState, useMemo } from "react";
import ReviewFilters from "./review-filters";
import ReviewCard from "./review-card";
import Pagination from "./pagination";
import { Review } from "./data";

interface ReviewsClientWrapperProps {
  reviews: Review[];
  topics: string[];
}

export default function ReviewsClientWrapper({
  reviews,
  topics,
}: ReviewsClientWrapperProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTopics, setActiveTopics] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("Highest rating");
  const [currentPage, setCurrentPage] = useState(1);
  const reviewsPerPage = 5;

  const toggleTopic = (topic: string) => {
    setActiveTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic],
    );
    setCurrentPage(1);
  };

  const filteredReviews = useMemo(() => {
    let result = [...reviews];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.text.toLowerCase().includes(query) ||
          r.name.toLowerCase().includes(query),
      );
    }

    if (activeTopics.length > 0) {
      result = result.filter((r) =>
        activeTopics.some((topic) =>
          r.text.toLowerCase().includes(topic.toLowerCase()),
        ),
      );
    }

    if (sortBy === "Highest rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "Newest") {
      result.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      );
    }

    return result;
  }, [reviews, searchQuery, activeTopics, sortBy]);

  const totalPages = Math.ceil(filteredReviews.length / reviewsPerPage);
  const paginatedReviews = filteredReviews.slice(
    (currentPage - 1) * reviewsPerPage,
    currentPage * reviewsPerPage,
  );

  return (
    <>
      <ReviewFilters
        searchQuery={searchQuery}
        onSearchChange={(v) => {
          setSearchQuery(v);
          setCurrentPage(1);
        }}
        activeTopics={activeTopics}
        onTopicToggle={toggleTopic}
        topics={topics}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <div className="mb-2 h-px bg-gray-200" />

      <div>
        {paginatedReviews.length > 0 ? (
          paginatedReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))
        ) : (
          <p className="py-12 text-center text-sm text-gray-400">
            No reviews match your filters.
          </p>
        )}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </>
  );
}
