import { MapPinHouse, ShieldCheck, ShoppingCart, UsersRound } from "lucide-react";

import {
  AdminPageHeader,
  AdminShell,
  MetricCard,
  SectionCard,
  StatusBadge,
} from "../_components/admin-ui";

const users = [
  ["Maya Thompson", "maya@example.com", "USER", "3 orders", "Default address"],
  ["Arif Rahman", "arif@example.com", "ADMIN", "12 orders", "2 addresses"],
  ["Nora Wilson", "nora@example.com", "USER", "1 order", "Guest converted"],
];

export default function UsersPage() {
  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Accounts"
        title="Users and addresses"
        description="Manage user roles, customer profiles, saved addresses, reviews, carts, and order history."
        action="Invite admin"
        actionHref="/dashboard/users?action=invite-admin"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Users" value="9,420" detail="+214 month" icon={UsersRound} />
        <MetricCard label="Admins" value="6" detail="Protected" icon={ShieldCheck} />
        <MetricCard label="Addresses" value="12.8K" detail="Saved" icon={MapPinHouse} />
        <MetricCard label="Active carts" value="318" detail="Guest + user" icon={ShoppingCart} />
      </div>

      <SectionCard
        title="Customer directory"
        description="Static model for User, Address, Cart, Review, and Order relationships."
      >
        <div className="grid gap-3">
          {users.map(([name, email, role, orders, address]) => (
            <article
              key={email}
              className="grid gap-4 rounded-xl border border-border bg-background p-4 md:grid-cols-[1fr_1fr_auto_auto]"
            >
              <div>
                <h3 className="font-semibold">{name}</h3>
                <p className="text-sm text-muted-foreground">{email}</p>
              </div>
              <p className="self-center text-sm text-muted-foreground">{address}</p>
              <p className="self-center text-sm font-bold">{orders}</p>
              <div className="self-center"><StatusBadge>{role}</StatusBadge></div>
            </article>
          ))}
        </div>
      </SectionCard>
    </AdminShell>
  );
}
