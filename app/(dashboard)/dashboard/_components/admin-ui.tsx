import type { ElementType, ReactNode } from "react";
import { Search } from "lucide-react";

import { AdminActionButton } from "./admin-actions";

type AdminPageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: string;
  actionHref?: string;
  onActionClick?: () => void;
};

export function AdminPageHeader({
  eyebrow,
  title,
  description,
  action,
  actionHref,
  onActionClick,
}: AdminPageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-sm font-medium text-muted-foreground">{eyebrow}</p>
        <h1 className="mt-1 text-3xl font-bold tracking-normal text-foreground md:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          {description}
        </p>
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
            placeholder="Search this section"
          />
          <button type="submit" className="sr-only">
            Search
          </button>
        </form>
        {action ? (
          <AdminActionButton
            action={action}
            href={onActionClick ? undefined : actionHref}
            onClick={onActionClick}
            className="h-11 bg-primary px-5 text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90"
          >
            {action}
          </AdminActionButton>
        ) : null}
      </div>
    </header>
  );
}

type MetricCardProps = {
  label: string;
  value: string;
  detail: string;
  icon: ElementType;
};

export function MetricCard({ label, value, detail, icon: Icon }: MetricCardProps) {
  return (
    <article className="rounded-xl border border-border bg-gradient-to-br from-card to-card/50 p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
          <Icon className="size-5" />
        </div>
        <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
          {detail}
        </span>
      </div>
      <p className="mt-6 text-sm font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 text-3xl font-bold text-foreground">{value}</p>
    </article>
  );
}

export function SectionCard({
  title,
  description,
  children,
  action,
  actionHref,
}: {
  title: string;
  description: string;
  children: ReactNode;
  action?: string;
  actionHref?: string;
}) {
  return (
    <section className="rounded-2xl border border-border bg-gradient-to-t from-card to-card/60 p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        {action ? (
          <AdminActionButton
            action={action}
            href={actionHref}
            className="h-9 border border-border px-4 hover:bg-muted"
          >
            {action}
          </AdminActionButton>
        ) : null}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function StatusBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-7 items-center rounded-full bg-secondary px-3 text-xs font-semibold text-secondary-foreground">
      {children}
    </span>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full flex-col gap-6">
      {children}
    </div>
  );
}
