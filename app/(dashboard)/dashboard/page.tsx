const stats = [
  { label: "Total revenue", value: "$148,320", delta: "+12.4%" },
  { label: "Orders", value: "3,204", delta: "+6.1%" },
  { label: "Active subscriptions", value: "1,284", delta: "+3.8%" },
  { label: "Return rate", value: "1.6%", delta: "-0.4%" },
];

const tasks = [
  {
    title: "Review low-inventory alerts",
    detail: "12 items below threshold",
  },
  {
    title: "Approve influencer shipment",
    detail: "2 pending requests",
  },
  {
    title: "Publish weekly report",
    detail: "Due today at 5 PM",
  },
];

const activity = [
  {
    title: "Order #NC-2045 shipped",
    detail: "Priority bundle sent to Chicago",
  },
  {
    title: "New wholesale inquiry",
    detail: "VitalWell Clinics, 3 locations",
  },
  {
    title: "Subscription paused",
    detail: "Customer requested 2-week hold",
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-3xl border border-border bg-background p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Admin overview
            </p>
            <h1 className="mt-3 text-3xl text-foreground">
              Welcome back, admin.
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Here is a snapshot of operations across NutriCore today.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="rounded-full border border-border bg-secondary/40 px-4 py-2 text-xs font-semibold text-foreground">
              Export report
            </button>
            <button className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">
              Create update
            </button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-secondary/30 p-4"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {stat.label}
            </p>
            <p className="mt-3 text-2xl font-semibold text-foreground">
              {stat.value}
            </p>
            <p className="mt-2 text-xs font-semibold text-primary">
              {stat.delta}
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl border border-border bg-background p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Revenue trend
              </p>
              <h2 className="mt-2 text-xl text-foreground">Weekly growth</h2>
            </div>
            <button className="text-xs font-semibold text-primary">
              View details
            </button>
          </div>
          <div className="mt-6 grid h-52 grid-cols-6 items-end gap-2">
            {[60, 72, 48, 80, 68, 92].map((height, index) => (
              <div key={`bar-${index}`} className="flex h-full items-end">
                <div
                  className="w-full rounded-full bg-primary/70"
                  style={{ height: `${height}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-secondary/30 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Key tasks
          </p>
          <h2 className="mt-2 text-xl text-foreground">Today&apos;s focus</h2>
          <div className="mt-6 space-y-4">
            {tasks.map((task) => (
              <div
                key={task.title}
                className="rounded-2xl border border-border bg-background p-4"
              >
                <p className="text-sm font-semibold text-foreground">
                  {task.title}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {task.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-border bg-background p-6 lg:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Fulfillment status
          </p>
          <h2 className="mt-2 text-xl text-foreground">Orders pipeline</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { label: "Queued", value: "84" },
              { label: "In progress", value: "46" },
              { label: "Delivered", value: "1,204" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-border bg-secondary/40 p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-2 text-2xl font-semibold text-foreground">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-secondary/30 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Recent activity
          </p>
          <h2 className="mt-2 text-xl text-foreground">Latest updates</h2>
          <div className="mt-6 space-y-4">
            {activity.map((item) => (
              <div key={item.title} className="border-b border-border pb-4">
                <p className="text-sm font-semibold text-foreground">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
