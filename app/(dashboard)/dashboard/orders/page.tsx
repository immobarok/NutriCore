import { ClipboardList, PackageCheck, ReceiptText, Truck } from "lucide-react";

import {
  AdminPageHeader,
  AdminShell,
  MetricCard,
  SectionCard,
  StatusBadge,
} from "../_components/admin-ui";

const orders = [
  ["ORD-2026-1048", "Maya Thompson", "Processing", "Completed", "$184.00"],
  ["ORD-2026-1047", "Guest checkout", "Pending", "Pending", "$92.00"],
  ["ORD-2026-1046", "Arif Rahman", "Shipped", "Completed", "$246.50"],
  ["ORD-2026-1045", "Nora Wilson", "Delivered", "Completed", "$128.00"],
];

export default function OrdersPage() {
  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Commerce"
        title="Orders"
        description="Manage order statuses, guest details, address snapshots, line items, promo code usage, and fulfillment state."
        action="Create order"
        actionHref="/dashboard/orders?action=create-order"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Pending" value="21" detail="Needs review" icon={ClipboardList} />
        <MetricCard label="Processing" value="38" detail="Packing" icon={PackageCheck} />
        <MetricCard label="Shipped" value="64" detail="In transit" icon={Truck} />
        <MetricCard label="Invoices" value="1,248" detail="Generated" icon={ReceiptText} />
      </div>

      <SectionCard
        title="Order queue"
        description="Static structure for registered and guest orders with payment state."
        action="Print batch"
        actionHref="/dashboard/orders?action=print-batch"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-separate border-spacing-y-2 text-left text-sm">
            <thead className="text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-3 py-2">Order</th>
                <th className="px-3 py-2">Customer</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Payment</th>
                <th className="px-3 py-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(([order, customer, status, payment, total]) => (
                <tr key={order} className="bg-muted/45">
                  <td className="rounded-l-xl px-3 py-4 font-semibold">{order}</td>
                  <td className="px-3 py-4 text-muted-foreground">{customer}</td>
                  <td className="px-3 py-4"><StatusBadge>{status}</StatusBadge></td>
                  <td className="px-3 py-4"><StatusBadge>{payment}</StatusBadge></td>
                  <td className="rounded-r-xl px-3 py-4 text-right font-bold">{total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </AdminShell>
  );
}
