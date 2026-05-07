import { Star } from "lucide-react";
import { RatingDistribution } from "./data";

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

function RatingBar({ stars, count, percentage }: RatingDistribution) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-3 text-[#1a2e1a]/60">{stars}</span>
      <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full rounded-full bg-[#1a2e1a]"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="w-10 text-right text-[#1a2e1a]/60">{count}</span>
    </div>
  );
}

export default function RatingSummary({
  distribution,
  totalReviews,
}: {
  distribution: RatingDistribution[];
  totalReviews: number;
}) {
  return (
    <div className="flex items-center gap-8">
      <div className="flex items-center gap-3">
        <span className="text-5xl font-light text-[#1a2e1a]">4.8</span>
        <div>
          <StarRating rating={5} />
          <p className="mt-1 text-xs text-gray-500">
            Based on {totalReviews.toLocaleString()} reviews
          </p>
        </div>
      </div>
      <div className="hidden w-48 space-y-1 sm:block">
        {distribution.map((item) => (
          <RatingBar key={item.stars} {...item} />
        ))}
      </div>
    </div>
  );
}
