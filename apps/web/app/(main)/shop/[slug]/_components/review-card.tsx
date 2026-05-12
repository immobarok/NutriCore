"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ThumbsUp, ThumbsDown, Star } from "lucide-react";
import { Review } from "./data";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= rating
              ? "fill-amber-500 text-amber-500"
              : "fill-gray-200 text-gray-200"
          }`}
        />
      ))}
    </div>
  );
}

export default function ReviewCard({ review }: { review: Review }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [helpfulCount, setHelpfulCount] = useState(review.helpful);
  const [unhelpfulCount, setUnhelpfulCount] = useState(review.unhelpful);
  const [userVote, setUserVote] = useState<"up" | "down" | null>(null);

  const handleVote = (type: "up" | "down") => {
    if (userVote === type) {
      setUserVote(null);
      if (type === "up") setHelpfulCount((p) => p - 1);
      else setUnhelpfulCount((p) => p - 1);
    } else {
      if (userVote === "up") setHelpfulCount((p) => p - 1);
      if (userVote === "down") setUnhelpfulCount((p) => p - 1);
      setUserVote(type);
      if (type === "up") setHelpfulCount((p) => p + 1);
      else setUnhelpfulCount((p) => p + 1);
    }
  };

  const isLongText = review.text.length > 200;
  const displayText =
    isLongText && !isExpanded ? review.text.slice(0, 200) + "..." : review.text;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="border-b border-gray-200 py-6 last:border-b-0"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-sm font-semibold text-[#1a2e1a]">
              {review.name}
            </span>
            <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-gray-500">
              {review.country}
            </span>
            {review.isVerified && (
              <span className="flex items-center gap-1 text-xs font-medium text-green-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified Reviewer
              </span>
            )}
          </div>

          <div className="mb-3 flex items-center gap-3">
            <StarRating rating={review.rating} />
            <span className="text-xs text-gray-400">{review.date}</span>
          </div>

          <p className="text-sm leading-relaxed text-[#1a2e1a]/80">
            {displayText}
            {isLongText && !isExpanded && (
              <button
                onClick={() => setIsExpanded(true)}
                className="ml-1 font-medium text-[#1a2e1a] underline underline-offset-2 hover:no-underline"
              >
                Read more
              </button>
            )}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end gap-4">
        <span className="text-xs text-gray-400">Was this review helpful?</span>
        <button
          onClick={() => handleVote("up")}
          className={`flex items-center gap-1 text-xs transition-colors ${
            userVote === "up"
              ? "text-[#1a2e1a]"
              : "text-gray-400 hover:text-[#1a2e1a]"
          }`}
        >
          <ThumbsUp className="h-3.5 w-3.5" />
          {helpfulCount}
        </button>
        <button
          onClick={() => handleVote("down")}
          className={`flex items-center gap-1 text-xs transition-colors ${
            userVote === "down"
              ? "text-[#1a2e1a]"
              : "text-gray-400 hover:text-[#1a2e1a]"
          }`}
        >
          <ThumbsDown className="h-3.5 w-3.5" />
          {unhelpfulCount}
        </button>
      </div>
    </motion.div>
  );
}
