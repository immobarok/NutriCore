import { Banknote, CreditCard, RefreshCcw, ShieldCheck } from "lucide-react";

import {
  AdminPageHeader,
  AdminShell,
  MetricCard,
  SectionCard,
  StatusBadge,
} from "../_components/admin-ui";

const payments = [
  ["ORD-2026-1048", "Stripe", "$184.00", "Completed", "txn_92834"],
  ["ORD-2026-1047", "PayPal", "$92.00", "Pending", "Pending capture"],
  ["ORD-2026-1041", "Stripe", "$64.00", "Refunded", "txn_92812"],
];

export default function PaymentsPage() {
  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Finance"
        title="Payments"
        description="Track provider, amount, transaction IDs, payment status, paid time, refunds, and order relation."
        action="Reconcile"
        actionHref="/dashboard/payments?action=reconcile"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Collected" value="$48.2K" detail="Completed" icon={Banknote} />
        <MetricCard label="Pending" value="$3.1K" detail="Awaiting" icon={CreditCard} />
        <MetricCard label="Refunded" value="$820" detail="This month" icon={RefreshCcw} />
        <MetricCard label="Success rate" value="98.4%" detail="Providers" icon={ShieldCheck} />
      </div>

      <SectionCard
        title="Payment ledger"
        description="Static structure for Payment and Order relation."
      >
        <div className="grid gap-3">
          {payments.map(([order, provider, amount, status, transaction]) => (
            <article
              key={`${order}-${status}`}
              className="grid gap-4 rounded-xl border border-border bg-background p-4 md:grid-cols-[1fr_auto_auto_auto]"
            >
              <div>
                <h3 className="font-semibold">{order}</h3>
                <p className="text-sm text-muted-foreground">{transaction}</p>
              </div>
              <p className="self-center text-sm text-muted-foreground">{provider}</p>
              <p className="self-center text-sm font-bold">{amount}</p>
              <div className="self-center"><StatusBadge>{status}</StatusBadge></div>
            </article>
          ))}
        </div>
      </SectionCard>
    </AdminShell>
  );
}
