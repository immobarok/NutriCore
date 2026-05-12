import { Atom, CircleDot, Layers3, ListChecks } from "lucide-react";

import {
  AdminPageHeader,
  AdminShell,
  MetricCard,
  SectionCard,
  StatusBadge,
} from "../_components/admin-ui";

const blocks = [
  ["Benefits", "ProductBenefit", "18 blocks", "Icon + text"],
  ["Ingredients", "Ingredient", "11 blocks", "Molecule + timeline"],
  ["Time benefits", "TimeBasedBenefit", "9 blocks", "Sortable"],
  ["Comparison", "ProductComparison", "5 tables", "Feature matrix"],
  ["Additional descriptions", "AdditionalDescription", "16 blocks", "Icon cards"],
];

export default function ContentPage() {
  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Product pages"
        title="Content blocks"
        description="Manage the advanced detail-page schema: benefits, ingredients, timelines, comparison tables, and additional descriptions."
        action="Add block"
        actionHref="/dashboard/content?action=add-block"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Benefit blocks" value="18" detail="Reusable" icon={ListChecks} />
        <MetricCard label="Ingredients" value="11" detail="Research" icon={Atom} />
        <MetricCard label="Timeline cards" value="9" detail="Ordered" icon={Layers3} />
        <MetricCard label="Comparison values" value="64" detail="Matrix" icon={CircleDot} />
      </div>

      <SectionCard
        title="Product detail builder"
        description="Static page to model all nested product detail sections from your schema."
      >
        <div className="grid gap-3">
          {blocks.map(([title, model, count, detail]) => (
            <article
              key={model}
              className="grid gap-4 rounded-xl border border-border bg-background p-4 md:grid-cols-[1fr_auto_auto]"
            >
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{model}</p>
              </div>
              <p className="self-center text-sm font-bold">{count}</p>
              <div className="self-center"><StatusBadge>{detail}</StatusBadge></div>
            </article>
          ))}
        </div>
      </SectionCard>
    </AdminShell>
  );
}
