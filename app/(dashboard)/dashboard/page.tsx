import {
  Activity,
  BadgePercent,
  Banknote,
  Boxes,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Layers3,
  MessageSquareText,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  Tags,
  Truck,
  UserRound,
  UsersRound,
} from "lucide-react";

import { AdminActionButton } from "./_components/admin-actions";
import { WeeklyCommerceAreaChart } from "./_components/weekly-commerce-area-chart";

const kpis = [
  {
    label: "Revenue",
    value: "$48.2K",
    change: "+18.4%",
    icon: Banknote,
  },
  {
    label: "Orders",
    value: "1,248",
    change: "+9.7%",
    icon: ClipboardList,
  },
  {
    label: "Products",
    value: "86",
    change: "74 active",
    icon: Boxes,
  },
  {
    label: "Reviews",
    value: "4.8",
    change: "312 total",
    icon: Star,
  },
];

const managementModules = [
  {
    title: "Products",
    detail: "Pricing, stock, badges, media, benefits, ingredients",
    count: "86 records",
    icon: PackageCheck,
  },
  {
    title: "Orders",
    detail: "Statuses, shipping snapshots, items, guest checkout",
    count: "21 pending",
    icon: Truck,
  },
  {
    title: "Offers",
    detail: "Product discounts, promo codes, campaign windows",
    count: "7 active",
    icon: BadgePercent,
  },
  {
    title: "Reviews",
    detail: "Verified reviews, helpful votes, moderation queue",
    count: "14 new",
    icon: MessageSquareText,
  },
];

const productWorkflows = [
  "Category and slug management",
  "Product gallery and thumbnail video",
  "Benefit, ingredient, and timeline blocks",
  "Comparison matrix with competitors",
  "Offer assignment and visibility controls",
];

const orderRows = [
  {
    order: "ORD-2026-1048",
    customer: "Maya Thompson",
    status: "Processing",
    payment: "Completed",
    total: "$184.00",
  },
  {
    order: "ORD-2026-1047",
    customer: "Guest - leo@example.com",
    status: "Pending",
    payment: "Pending",
    total: "$92.00",
  },
  {
    order: "ORD-2026-1046",
    customer: "Arif Rahman",
    status: "Shipped",
    payment: "Completed",
    total: "$246.50",
  },
];

const productRows = [
  {
    name: "AM-02 Focus Capsules",
    category: "Cognitive Energy",
    stock: 128,
    price: "$64.00",
    rating: "4.9",
  },
  {
    name: "Daily Microbiome Blend",
    category: "Gut Health",
    stock: 42,
    price: "$48.00",
    rating: "4.7",
  },
  {
    name: "Recovery Greens Pack",
    category: "Nutrition",
    stock: 16,
    price: "$39.00",
    rating: "4.6",
  },
];

const timelineBlocks = [
  {
    label: "Week 1",
    title: "Early energy response",
  },
  {
    label: "Week 4",
    title: "Microbiome balance",
  },
  {
    label: "Week 8",
    title: "Sustained focus routine",
  },
];

const quickActions = [
  {
    label: "Add Product",
    icon: Sparkles,
  },
  {
    label: "Create Offer",
    icon: Tags,
  },
  {
    label: "Review Orders",
    icon: ShoppingCart,
  },
  {
    label: "Manage Users",
    icon: UsersRound,
  },
];

function StatusPill({ value }: { value: string }) {
  const styles: Record<string, string> = {
    Processing: "bg-amber-100 text-amber-800",
    Pending: "bg-red-100 text-red-800",
    Shipped: "bg-emerald-100 text-emerald-800",
    Completed: "bg-emerald-100 text-emerald-800",
  };

  return (
    <span
      className={`inline-flex h-7 items-center rounded-full px-3 text-xs font-semibold ${
        styles[value] ?? "bg-muted text-muted-foreground"
      }`}
    >
      {value}
    </span>
  );
}

export default function DashboardPage() {
  return (
    <div className="mx-auto flex w-full flex-col gap-6">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Admin Dashboard
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-normal text-foreground md:text-4xl">
            NutriCore operations
          </h1>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <form
            action="/dashboard"
            className="flex h-11 min-w-0 items-center gap-3 rounded-lg border border-border bg-card px-4 shadow-sm transition focus-within:border-primary/60 focus-within:shadow-md sm:w-80"
          >
            <Search className="size-4 text-muted-foreground" />
            <input
              name="q"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              placeholder="Search orders, products, users"
            />
            <button type="submit" className="sr-only">
              Search
            </button>
          </form>
          <AdminActionButton
            action="New product workspace opened"
            description="Routing you to the product manager with the add-product action selected."
            href="/dashboard/products?action=add-product"
            className="h-11 bg-primary px-5 text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90"
          >
            <Sparkles className="size-4" />
            New product
          </AdminActionButton>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.label}
              className="rounded-xl border border-border bg-gradient-to-br from-card to-card/50 p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="size-5" />
                </div>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  {item.change}
                </span>
              </div>
              <p className="mt-6 text-sm font-medium text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-1 text-3xl font-bold text-foreground">
                {item.value}
              </p>
            </article>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_430px]">
        <div className="overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-card to-card/50 p-5 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Activity className="size-4" />
                Revenue pulse
              </div>
              <h2 className="mt-2 text-xl font-bold text-foreground">
                Weekly commerce performance
              </h2>
              <p className="text-sm text-muted-foreground">
                A clean static chart surface for revenue, order volume, and
                conversion trends.
              </p>
            </div>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
              Last 7 days
            </span>
          </div>

          <WeeklyCommerceAreaChart />
        </div>

        <div className="rounded-2xl border border-border bg-gradient-to-br from-primary via-primary to-primary/80 p-5 text-primary-foreground shadow-xl shadow-primary/15">
          <p className="text-sm font-semibold text-primary-foreground/70">
            Conversion health
          </p>
          <div className="mx-auto mt-6 grid size-52 place-items-center rounded-full bg-[conic-gradient(var(--background)_0_67%,rgb(255_255_255_/_0.16)_67%_100%)]">
            <div className="grid size-36 place-items-center rounded-full bg-primary text-center shadow-inner shadow-black/20">
              <div>
                <p className="text-4xl font-bold">67%</p>
                <p className="text-xs font-semibold text-primary-foreground/65">
                  checkout conversion
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-white/10 p-3">
              <p className="text-lg font-bold">318</p>
              <p className="text-xs text-primary-foreground/65">Carts</p>
            </div>
            <div className="rounded-xl bg-white/10 p-3">
              <p className="text-lg font-bold">142</p>
              <p className="text-xs text-primary-foreground/65">Codes</p>
            </div>
            <div className="rounded-xl bg-white/10 p-3">
              <p className="text-lg font-bold">21</p>
              <p className="text-xs text-primary-foreground/65">Pending</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.45fr_0.85fr]">
        <div className="overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground shadow-xl shadow-primary/15">
          <div className="grid gap-8 p-6 lg:grid-cols-[1fr_320px] lg:p-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold">
                <ShieldCheck className="size-4" />
                Schema coverage
              </div>
              <h2 className="mt-5 max-w-2xl text-3xl font-bold tracking-normal md:text-4xl">
                Manage the complete commerce system from one workspace.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-primary-foreground/75">
                Static admin concept for users, products, categories, carts,
                offers, promo codes, orders, payments, reviews, and all
                product-detail content blocks in your Prisma schema.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {productWorkflows.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3"
                  >
                    <CheckCircle2 className="size-4 text-emerald-200" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-background p-5 text-foreground">
              <p className="text-sm font-semibold text-muted-foreground">
                Content readiness
              </p>
              <div className="mx-auto mt-6 grid size-48 place-items-center rounded-full bg-[conic-gradient(var(--primary)_0_82%,var(--secondary)_82%_100%)]">
                <div className="grid size-32 place-items-center rounded-full bg-card text-center shadow-inner">
                  <div>
                    <p className="text-4xl font-bold">82%</p>
                    <p className="text-xs font-medium text-muted-foreground">
                      configured
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-xl font-bold">18</p>
                  <p className="text-xs text-muted-foreground">Benefits</p>
                </div>
                <div>
                  <p className="text-xl font-bold">11</p>
                  <p className="text-xs text-muted-foreground">Ingredients</p>
                </div>
                <div>
                  <p className="text-xl font-bold">5</p>
                  <p className="text-xs text-muted-foreground">Tables</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className="grid gap-4">
          {managementModules.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-xl border border-border bg-gradient-to-r from-card to-card/40 p-5 shadow-sm transition hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-5 text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                    {item.count}
                  </span>
                </div>
              </article>
            );
          })}
        </aside>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_430px]">
        <div className="rounded-2xl border border-border bg-gradient-to-t from-card to-card/60 p-5 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-foreground">
                Order command center
              </h2>
              <p className="text-sm text-muted-foreground">
                Status, payment, fulfillment, and promo-code visibility.
              </p>
            </div>
            <AdminActionButton
              action="Opening full order queue"
              href="/dashboard/orders"
              className="h-9 border border-border px-4 hover:bg-muted"
            >
              View all
            </AdminActionButton>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[720px] border-separate border-spacing-y-2 text-left text-sm">
              <thead className="text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 font-semibold">Order</th>
                  <th className="px-3 py-2 font-semibold">Customer</th>
                  <th className="px-3 py-2 font-semibold">Order Status</th>
                  <th className="px-3 py-2 font-semibold">Payment</th>
                  <th className="px-3 py-2 text-right font-semibold">Total</th>
                </tr>
              </thead>
              <tbody>
                {orderRows.map((row) => (
                  <tr key={row.order} className="bg-muted/45">
                    <td className="rounded-l-xl px-3 py-4 font-semibold">
                      {row.order}
                    </td>
                    <td className="px-3 py-4 text-muted-foreground">
                      {row.customer}
                    </td>
                    <td className="px-3 py-4">
                      <StatusPill value={row.status} />
                    </td>
                    <td className="px-3 py-4">
                      <StatusPill value={row.payment} />
                    </td>
                    <td className="rounded-r-xl px-3 py-4 text-right font-bold">
                      {row.total}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-gradient-to-t from-card to-card/60 p-5 shadow-sm">
          <h2 className="text-xl font-bold text-foreground">Quick actions</h2>
          <p className="text-sm text-muted-foreground">
            Common admin tasks mapped to your schema.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {quickActions.map((item) => {
              const Icon = item.icon;

              return (
                <AdminActionButton
                  key={item.label}
                  action={`${item.label} selected`}
                  description="The matching admin module is now opening."
                  href={
                    item.label === "Add Product"
                      ? "/dashboard/products?action=add-product"
                      : item.label === "Create Offer"
                        ? "/dashboard/marketing?action=create-campaign"
                        : item.label === "Review Orders"
                          ? "/dashboard/orders?action=review"
                          : "/dashboard/users?action=manage"
                  }
                  className="flex min-h-28 flex-col items-start justify-between rounded-xl border border-border bg-background p-4 text-left shadow-sm transition hover:border-primary/30 hover:bg-secondary"
                >
                  <Icon className="size-5 text-primary" />
                  <span className="text-sm font-semibold">{item.label}</span>
                </AdminActionButton>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_430px]">
        <div className="rounded-2xl border border-border bg-gradient-to-t from-card to-card/60 p-5 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-foreground">
                Product inventory
              </h2>
              <p className="text-sm text-muted-foreground">
                Product, category, stock, rating, and pricing snapshot.
              </p>
            </div>
            <div className="flex gap-2">
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                Active
              </span>
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                Drafts
              </span>
            </div>
          </div>

          <div className="mt-5 grid gap-3">
            {productRows.map((product) => (
              <article
                key={product.name}
                className="grid gap-4 rounded-xl border border-border bg-background p-4 md:grid-cols-[1fr_auto_auto_auto]"
              >
                <div>
                  <h3 className="font-semibold text-foreground">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {product.category}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Stock</p>
                  <p className="font-bold">{product.stock}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Price</p>
                  <p className="font-bold">{product.price}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Rating</p>
                  <p className="font-bold">{product.rating}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-gradient-to-t from-card to-card/60 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-foreground">
                Detail page builder
              </h2>
              <p className="text-sm text-muted-foreground">
                Timeline, ingredients, extra descriptions, comparisons.
              </p>
            </div>
            <Layers3 className="size-6 text-primary" />
          </div>

          <div className="mt-6 grid gap-3">
            {timelineBlocks.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-xl bg-muted/60 p-4"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">
                  {item.label.replace("Week ", "W")}
                </div>
                <div>
                  <p className="font-semibold">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <UserRound className="size-5 text-primary" />
          <p className="mt-5 text-2xl font-bold">9,420</p>
          <p className="text-sm text-muted-foreground">Registered users</p>
        </article>
        <article className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <CreditCard className="size-5 text-primary" />
          <p className="mt-5 text-2xl font-bold">$12.8K</p>
          <p className="text-sm text-muted-foreground">Completed payments</p>
        </article>
        <article className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <Tags className="size-5 text-primary" />
          <p className="mt-5 text-2xl font-bold">FOCUS20</p>
          <p className="text-sm text-muted-foreground">Top promo code</p>
        </article>
        <article className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <ShoppingCart className="size-5 text-primary" />
          <p className="mt-5 text-2xl font-bold">318</p>
          <p className="text-sm text-muted-foreground">Active carts</p>
        </article>
      </section>
    </div>
  );
}
