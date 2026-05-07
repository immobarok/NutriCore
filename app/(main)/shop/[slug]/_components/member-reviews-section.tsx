import RatingSummary from "./rating-summary";
import ReviewsClientWrapper from "./reviews-client-wrapper";
import { ratingDistribution, topics, reviewsData } from "./data";

export default function MemberReviewsSection() {
  const totalReviews = 12467;

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto container px-4 md:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-normal leading-tight text-[#1a2e1a] md:text-4xl">
              Member
              <br />
              Reviews
            </h2>
          </div>

          <RatingSummary
            distribution={ratingDistribution}
            totalReviews={totalReviews}
          />
        </div>

        {/* Client-side interactive area */}
        <ReviewsClientWrapper reviews={reviewsData} topics={topics} />
      </div>
    </section>
  );
}
