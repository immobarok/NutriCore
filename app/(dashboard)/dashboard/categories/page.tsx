"use client";

import type { FormEvent, ReactNode } from "react";
import { useMemo, useState } from "react";
import {
  Eye,
  FolderTree,
  ImageIcon,
  Link2,
  Pencil,
  Search,
  Tags,
  X,
} from "lucide-react";
import { toast } from "sonner";

import {
  AdminPageHeader,
  AdminShell,
  MetricCard,
  SectionCard,
  StatusBadge,
} from "../_components/admin-ui";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
} from "@/components/animate-ui/components/radix/sheet";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

type CategoryStatus = "PUBLISHED" | "DRAFT" | "ARCHIVED";

type CatalogProduct = {
  id: string;
  title: string;
};

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  status: CategoryStatus;
  productIds: string[];
  createdAt: string;
  updatedAt: string;
};

const availableProducts: CatalogProduct[] = [
  { id: "am-02-focus-capsules", title: "AM-02 Focus Capsules" },
  { id: "daily-microbiome-blend", title: "Daily Microbiome Blend" },
  { id: "recovery-greens-pack", title: "Recovery Greens Pack" },
  { id: "sleep-reset-sachets", title: "Sleep Reset Sachets" },
  { id: "probiotic-travel-kit", title: "Probiotic Travel Kit" },
  { id: "electrolyte-mineral-drops", title: "Electrolyte Mineral Drops" },
];

const initialCategories: Category[] = [
  {
    id: "cat_cognitive",
    name: "Cognitive Energy",
    slug: "cognitive-energy",
    description: "Products that support focus, clarity, and sustained energy.",
    image: "/images/categories/cognitive-energy.png",
    status: "PUBLISHED",
    productIds: ["am-02-focus-capsules", "electrolyte-mineral-drops"],
    createdAt: "2026-04-20T08:30:00.000Z",
    updatedAt: "2026-05-06T11:10:00.000Z",
  },
  {
    id: "cat_gut",
    name: "Gut Health",
    slug: "gut-health",
    description: "Daily microbiome and digestive support products.",
    image: "/images/categories/gut-health.png",
    status: "PUBLISHED",
    productIds: ["daily-microbiome-blend", "probiotic-travel-kit"],
    createdAt: "2026-04-18T09:15:00.000Z",
    updatedAt: "2026-05-04T10:05:00.000Z",
  },
  {
    id: "cat_recovery",
    name: "Recovery",
    slug: "recovery",
    description: "Sleep, stress, and post-training recovery support.",
    image: "/images/categories/recovery.png",
    status: "PUBLISHED",
    productIds: ["recovery-greens-pack", "sleep-reset-sachets"],
    createdAt: "2026-04-15T14:20:00.000Z",
    updatedAt: "2026-05-01T17:45:00.000Z",
  },
  {
    id: "cat_nutrition",
    name: "Nutrition",
    slug: "nutrition",
    description: "Foundational nutrition and daily wellness essentials.",
    image: "/images/categories/nutrition.png",
    status: "DRAFT",
    productIds: ["recovery-greens-pack", "electrolyte-mineral-drops"],
    createdAt: "2026-04-12T12:00:00.000Z",
    updatedAt: "2026-04-28T16:30:00.000Z",
  },
];

const statusOptions: CategoryStatus[] = ["PUBLISHED", "DRAFT", "ARCHIVED"];

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<CategoryStatus | "ALL">(
    "ALL",
  );
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const activeCategory =
    categories.find((category) => category.id === activeCategoryId) ?? null;

  const filteredCategories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return categories.filter((category) => {
      const matchesQuery = [
        category.name,
        category.slug,
        category.description,
        category.image,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
      const matchesStatus =
        statusFilter === "ALL" || category.status === statusFilter;

      return matchesQuery && matchesStatus;
    });
  }, [categories, query, statusFilter]);

  const metrics = useMemo(
    () => ({
      total: categories.length,
      linkedProducts: categories.reduce(
        (sum, category) => sum + category.productIds.length,
        0,
      ),
      media: categories.filter((category) => category.image.trim()).length,
      published: categories.filter((category) => category.status === "PUBLISHED")
        .length,
    }),
    [categories],
  );

  function createCategory(formData: FormData) {
    const name = String(formData.get("name") || "").trim();
    const slug = slugify(String(formData.get("slug") || name));

    if (!name || !slug) {
      toast.error("Name and slug are required");
      return;
    }

    if (categories.some((category) => category.slug === slug)) {
      toast.error("Slug already exists", {
        description: "Use a unique category slug before saving.",
      });
      return;
    }

    const selectedProducts = availableProducts
      .filter((product) => formData.get(`product-${product.id}`) === "on")
      .map((product) => product.id);
    const now = new Date().toISOString();
    const newCategory: Category = {
      id: `cat_${Date.now()}`,
      name,
      slug,
      description: String(formData.get("description") || "").trim(),
      image: String(formData.get("image") || "").trim(),
      status: formData.get("isPublished") === "on" ? "PUBLISHED" : "DRAFT",
      productIds: selectedProducts,
      createdAt: now,
      updatedAt: now,
    };

    setCategories((currentCategories) => [newCategory, ...currentCategories]);
    setIsCreateOpen(false);
    setActiveCategoryId(newCategory.id);
    toast.success("Category created", {
      description: `${newCategory.name} is ready to manage.`,
    });
  }

  function updateCategory(id: string, updates: Partial<Category>) {
    setCategories((currentCategories) =>
      currentCategories.map((category) =>
        category.id === id
          ? { ...category, ...updates, updatedAt: new Date().toISOString() }
          : category,
      ),
    );
  }

  function deleteCategory(id: string) {
    setCategories((currentCategories) =>
      currentCategories.filter((category) => category.id !== id),
    );
    setActiveCategoryId(null);
    toast.success("Category removed from dashboard");
  }

  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Catalog"
        title="Categories"
        description="Manage category names, slugs, descriptions, images, visibility, and connected products."
        action="New category"
        onActionClick={() => setIsCreateOpen(true)}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Categories"
          value={String(metrics.total)}
          detail={`${metrics.published} published`}
          icon={FolderTree}
        />
        <MetricCard
          label="Product links"
          value={String(metrics.linkedProducts)}
          detail="Mapped"
          icon={Link2}
        />
        <MetricCard
          label="Category media"
          value={String(metrics.media)}
          detail="Hero images"
          icon={ImageIcon}
        />
        <MetricCard
          label="Drafts"
          value={String(
            categories.filter((category) => category.status === "DRAFT").length,
          )}
          detail="Needs review"
          icon={Tags}
        />
      </div>

      <SectionCard
        title="Category structure"
        description="Search, filter, create, edit, publish, archive, and map products to categories."
      >
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-[1fr_220px]">
            <div className="flex h-10 items-center gap-2 rounded-lg border border-border bg-background px-3">
              <Search className="size-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-8 border-0 px-0 focus-visible:ring-0"
                placeholder="Search name, slug, description, image"
              />
            </div>

            <Select
              value={statusFilter}
              onValueChange={(value) =>
                setStatusFilter(value as CategoryStatus | "ALL")
              }
            >
              <SelectTrigger className="h-10 w-full bg-background">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All statuses</SelectItem>
                {statusOptions.map((status) => (
                  <SelectItem key={status} value={status}>
                    {formatStatus(status)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-3">
            {filteredCategories.map((category) => (
              <article
                key={category.id}
                className="grid gap-4 rounded-xl border border-border bg-background p-4 lg:grid-cols-[1.2fr_0.9fr_auto_auto]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                    <Tags className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate font-semibold">{category.name}</h3>
                    <p className="line-clamp-1 text-sm text-muted-foreground">
                      {category.description || "No description yet"}
                    </p>
                  </div>
                </div>

                <div className="self-center">
                  <p className="text-sm font-medium">/{category.slug}</p>
                  <p className="line-clamp-1 text-xs text-muted-foreground">
                    {category.image || "No image"}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 self-center">
                  <StatusBadge>{formatStatus(category.status)}</StatusBadge>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                    {category.productIds.length} products
                  </span>
                </div>

                <div className="flex items-center justify-end gap-2 self-center">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      updateCategory(category.id, {
                        status:
                          category.status === "PUBLISHED"
                            ? "DRAFT"
                            : "PUBLISHED",
                      })
                    }
                  >
                    <Eye className="size-4" />
                    {category.status === "PUBLISHED" ? "Unpublish" : "Publish"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => setActiveCategoryId(category.id)}
                  >
                    <Pencil className="size-4" />
                    Edit
                  </Button>
                </div>
              </article>
            ))}
          </div>

          {filteredCategories.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-background p-8 text-center">
              <p className="font-semibold text-foreground">No categories found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Adjust search or filters to see more category records.
              </p>
            </div>
          ) : null}
        </div>
      </SectionCard>

      <CategoryFormSheet
        mode="create"
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onSubmit={createCategory}
      />

      <CategoryFormSheet
        key={activeCategory?.id ?? "edit-category"}
        mode="edit"
        category={activeCategory}
        open={Boolean(activeCategory)}
        onOpenChange={(open) => {
          if (!open) setActiveCategoryId(null);
        }}
        onDelete={deleteCategory}
        onUpdate={updateCategory}
      />
    </AdminShell>
  );
}

function CategoryFormSheet({
  category,
  mode,
  onDelete,
  onOpenChange,
  onSubmit,
  onUpdate,
  open,
}: {
  category?: Category | null;
  mode: "create" | "edit";
  onDelete?: (id: string) => void;
  onOpenChange: (open: boolean) => void;
  onSubmit?: (formData: FormData) => void;
  onUpdate?: (id: string, updates: Partial<Category>) => void;
  open: boolean;
}) {
  const [draftProductIds, setDraftProductIds] = useState<string[]>(
    category?.productIds ?? [],
  );

  const isEdit = mode === "edit" && category;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (!isEdit) {
      onSubmit?.(formData);
      return;
    }

    const name = String(formData.get("name") || "").trim();
    const slug = slugify(String(formData.get("slug") || name));

    if (!name || !slug) {
      toast.error("Name and slug are required");
      return;
    }

    onUpdate?.(category.id, {
      name,
      slug,
      description: String(formData.get("description") || "").trim(),
      image: String(formData.get("image") || "").trim(),
      status: formData.get("isPublished") === "on" ? "PUBLISHED" : "DRAFT",
      productIds: draftProductIds,
    });
    toast.success("Category updated", {
      description: `${name} changes are reflected in the dashboard.`,
    });
  }

  function toggleProduct(productId: string) {
    setDraftProductIds((currentIds) =>
      currentIds.includes(productId)
        ? currentIds.filter((id) => id !== productId)
        : [...currentIds, productId],
    );
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(nextOpen) => {
        if (nextOpen) setDraftProductIds(category?.productIds ?? []);
        onOpenChange(nextOpen);
      }}
    >
      <SheetPortal>
        <SheetOverlay className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" />
        <SheetContent
          side="right"
          className="z-50 flex h-dvh w-full max-w-xl flex-col border-l border-border bg-background shadow-2xl sm:max-w-2xl"
        >
          <SheetHeader className="flex flex-row items-start justify-between gap-4 border-b border-border px-6 py-5">
            <div>
              <SheetTitle className="text-2xl font-bold text-foreground">
                {isEdit ? "Edit category" : "New category"}
              </SheetTitle>
              <SheetDescription className="mt-1 text-sm text-muted-foreground">
                Manage category fields and product mappings.
              </SheetDescription>
            </div>
            <SheetClose asChild>
              <Button variant="ghost" size="icon" aria-label="Close category">
                <X className="size-4" />
              </Button>
            </SheetClose>
          </SheetHeader>

          <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
              <Panel title="Category details">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" htmlFor={`${mode}-category-name`}>
                    <Input
                      id={`${mode}-category-name`}
                      name="name"
                      defaultValue={category?.name ?? ""}
                      placeholder="Gut Health"
                      required
                    />
                  </Field>
                  <Field label="Slug" htmlFor={`${mode}-category-slug`}>
                    <Input
                      id={`${mode}-category-slug`}
                      name="slug"
                      defaultValue={category?.slug ?? ""}
                      placeholder="gut-health"
                      required
                    />
                  </Field>
                </div>

                <Field label="Image URL" htmlFor={`${mode}-category-image`}>
                  <Input
                    id={`${mode}-category-image`}
                    name="image"
                    defaultValue={category?.image ?? ""}
                    placeholder="/images/categories/gut-health.png"
                  />
                </Field>

                <Field
                  label="Description"
                  htmlFor={`${mode}-category-description`}
                >
                  <Textarea
                    id={`${mode}-category-description`}
                    name="description"
                    defaultValue={category?.description ?? ""}
                    placeholder="Describe what products belong in this category."
                    className="min-h-28"
                  />
                </Field>

                <div className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3">
                  <div>
                    <Label htmlFor={`${mode}-category-published`}>
                      Published
                    </Label>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Show this category in catalog navigation and storefronts.
                    </p>
                  </div>
                  <Switch
                    id={`${mode}-category-published`}
                    name="isPublished"
                    defaultChecked={category?.status === "PUBLISHED"}
                  />
                </div>
              </Panel>

              <Panel title="Connected products">
                <div className="grid gap-3">
                  {availableProducts.map((product) => (
                    <label
                      key={product.id}
                      className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3"
                    >
                      <span className="text-sm font-medium">
                        {product.title}
                      </span>
                      {isEdit ? (
                        <Checkbox
                          checked={draftProductIds.includes(product.id)}
                          onCheckedChange={() => toggleProduct(product.id)}
                          aria-label={`Toggle ${product.title}`}
                        />
                      ) : (
                        <Checkbox
                          name={`product-${product.id}`}
                          aria-label={`Toggle ${product.title}`}
                        />
                      )}
                    </label>
                  ))}
                </div>
              </Panel>

              {isEdit ? (
                <Panel title="Record metadata">
                  <DetailGrid
                    items={[
                      ["Category ID", category.id],
                      ["Created", formatDate(category.createdAt)],
                      ["Updated", formatDate(category.updatedAt)],
                      ["Status", formatStatus(category.status)],
                    ]}
                  />
                </Panel>
              ) : null}
            </div>

            <SheetFooter className="flex flex-col-reverse gap-3 border-t border-border px-6 py-4 sm:flex-row sm:justify-end">
              {isEdit ? (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      onUpdate?.(category.id, { status: "ARCHIVED" });
                      toast.success("Category archived");
                    }}
                  >
                    Archive
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => onDelete?.(category.id)}
                  >
                    Delete
                  </Button>
                </>
              ) : null}
              <SheetClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </SheetClose>
              <Button type="submit">{isEdit ? "Save changes" : "Create"}</Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </SheetPortal>
    </Sheet>
  );
}

function Panel({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section className="space-y-4 rounded-xl border border-border bg-card/60 p-4">
      <h3 className="text-base font-bold text-foreground">{title}</h3>
      {children}
    </section>
  );
}

function Field({
  children,
  htmlFor,
  label,
}: {
  children: ReactNode;
  htmlFor: string;
  label: string;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}

function DetailGrid({ items }: { items: Array<[string, string]> }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-lg bg-background p-3">
          <dt className="text-xs uppercase text-muted-foreground">{label}</dt>
          <dd className="mt-1 font-semibold text-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatStatus(status: string) {
  return status
    .split("_")
    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(" ");
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}
