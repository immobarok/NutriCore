import { MessageSquareText, ShieldCheck, Star, ThumbsUp } from "lucide-react";

import {
  AdminPageHeader,
  AdminShell,
  MetricCard,
  SectionCard,
  StatusBadge,
} from "../_components/admin-ui";

const reviews = [
  ["AM-02 Focus Capsules", "5", "Verified", "Clean energy without crash"],
  ["Daily Microbiome Blend", "4", "Unverified", "Gentle and consistent"],
  ["Recovery Greens Pack", "5", "Verified", "Easy morning routine"],
];

export default function ReviewsPage() {
  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Trust"
        title="Reviews"
        description="Moderate product reviews, verified purchase state, rating summaries, and helpful counts."
        action="Moderate queue"
        actionHref="/dashboard/reviews?action=moderate"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Average rating" value="4.8" detail="All products" icon={Star} />
        <MetricCard label="New reviews" value="14" detail="Needs check" icon={MessageSquareText} />
        <MetricCard label="Verified" value="84%" detail="Purchased" icon={ShieldCheck} />
        <MetricCard label="Helpful votes" value="2,901" detail="+18%" icon={ThumbsUp} />
      </div>

      <SectionCard
        title="Review moderation"
        description="Static cards for rating, title, content, verified badge, and helpful score."
      >
        <div className="grid gap-3">
          {reviews.map(([product, rating, verified, title]) => (
            <article key={title} className="rounded-xl border border-border bg-background p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{product}</p>
                  <h3 className="mt-1 font-semibold">{title}</h3>
                </div>
                <div className="flex gap-2">
                  <StatusBadge>{rating} stars</StatusBadge>
                  <StatusBadge>{verified}</StatusBadge>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Customer review content preview appears here with moderation actions in the final implementation.
              </p>
            </article>
          ))}
        </div>
      </SectionCard>
    </AdminShell>
  );
}
