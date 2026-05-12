import { BadgePercent, CalendarClock, TicketPercent, Tags } from "lucide-react";

import {
  AdminPageHeader,
  AdminShell,
  MetricCard,
  SectionCard,
  StatusBadge,
} from "../_components/admin-ui";

const campaigns = [
  ["Summer Sale", "Percentage", "20%", "7 products", "Active"],
  ["FOCUS20", "Promo code", "20%", "142 uses", "Active"],
  ["Bundle Boost", "Fixed amount", "$12", "3 products", "Scheduled"],
];

export default function MarketingPage() {
  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Growth"
        title="Offers and promo codes"
        description="Manage product-specific offers and checkout-level promo codes with active windows, limits, and discount types."
        action="Create campaign"
        actionHref="/dashboard/marketing?action=create-campaign"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Active offers" value="7" detail="Product level" icon={Tags} />
        <MetricCard label="Promo codes" value="18" detail="Checkout" icon={TicketPercent} />
        <MetricCard label="Discount value" value="$8.4K" detail="This month" icon={BadgePercent} />
        <MetricCard label="Scheduled" value="4" detail="Date windows" icon={CalendarClock} />
      </div>

      <SectionCard
        title="Campaign planner"
        description="Static design for Offer, ProductOffer, and PromoCode models."
      >
        <div className="grid gap-3">
          {campaigns.map(([title, type, value, scope, status]) => (
            <article
              key={title}
              className="grid gap-4 rounded-xl border border-border bg-background p-4 md:grid-cols-[1fr_auto_auto_auto]"
            >
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{type}</p>
              </div>
              <p className="self-center text-sm font-bold">{value}</p>
              <p className="self-center text-sm text-muted-foreground">{scope}</p>
              <div className="self-center"><StatusBadge>{status}</StatusBadge></div>
            </article>
          ))}
        </div>
      </SectionCard>
    </AdminShell>
  );
}
