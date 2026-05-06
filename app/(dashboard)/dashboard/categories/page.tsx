import { FolderTree, ImageIcon, Link2, Tags } from "lucide-react";

import {
  AdminPageHeader,
  AdminShell,
  MetricCard,
  SectionCard,
  StatusBadge,
} from "../_components/admin-ui";

const categories = [
  ["Cognitive Energy", "cognitive-energy", "24 products", "Published"],
  ["Gut Health", "gut-health", "18 products", "Published"],
  ["Recovery", "recovery", "11 products", "Published"],
  ["Nutrition", "nutrition", "33 products", "Published"],
];

export default function CategoriesPage() {
  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Catalog"
        title="Categories"
        description="Design category management for name, slug, description, image, and connected products."
        action="New category"
        actionHref="/dashboard/categories?action=new-category"
      />

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Categories" value="12" detail="All visible" icon={FolderTree} />
        <MetricCard label="Product links" value="86" detail="Mapped" icon={Link2} />
        <MetricCard label="Category media" value="12" detail="Hero images" icon={ImageIcon} />
      </div>

      <SectionCard
        title="Category structure"
        description="Static category table based on Category and Product relations."
      >
        <div className="grid gap-3">
          {categories.map(([name, slug, products, status]) => (
            <article
              key={name}
              className="grid gap-4 rounded-xl border border-border bg-background p-4 md:grid-cols-[1fr_1fr_auto_auto]"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                  <Tags className="size-5" />
                </div>
                <div>
                  <h3 className="font-semibold">{name}</h3>
                  <p className="text-sm text-muted-foreground">Description block ready</p>
                </div>
              </div>
              <p className="self-center text-sm text-muted-foreground">/{slug}</p>
              <p className="self-center text-sm font-bold">{products}</p>
              <div className="self-center">
                <StatusBadge>{status}</StatusBadge>
              </div>
            </article>
          ))}
        </div>
      </SectionCard>
    </AdminShell>
  );
}
