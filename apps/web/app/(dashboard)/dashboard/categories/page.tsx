"use client";

import type { FormEvent, ReactNode } from "react";
import { useMemo, useState, useEffect } from "react";
import {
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
} from "../_components/admin-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { Textarea } from "@/components/ui/textarea";

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
  createdAt: string;
  updatedAt: string;
};

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [query, setQuery] = useState("");
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCategories = () => {
    setIsLoading(true);
    fetch("http://localhost:8000/api/v1/categories")
      .then((res) => res.json())
      .then((data) => {
        if (data?.data?.data) {
          setCategories(data.data.data);
        } else if (data?.data && Array.isArray(data.data)) {
          setCategories(data.data);
        }
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to fetch categories");
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const activeCategory = categories.find((c) => c.id === activeCategoryId) ?? null;

  const filteredCategories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return categories;

    return categories.filter((category) => {
      return [category.name, category.slug, category.description]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [categories, query]);

  const metrics = useMemo(
    () => ({
      total: categories.length,
      linkedProducts: categories.reduce((sum, category) => sum + (category.productCount || 0), 0),
      media: categories.filter((category) => category.image?.trim()).length,
    }),
    [categories],
  );

  async function createCategory(formData: FormData) {
    const name = String(formData.get("name") || "").trim();
    if (!name) {
      toast.error("Name is required");
      return;
    }

    let imageUrl = "";
    const imageFile = formData.get("imageFile") as File;
    if (imageFile && imageFile.size > 0) {
      const uploadFormData = new FormData();
      uploadFormData.append("file", imageFile);
      try {
        const res = await fetch("http://localhost:8000/api/v1/upload/image", {
          method: "POST",
          body: uploadFormData,
        });
        if (res.ok) {
          const uploaded = await res.json();
          imageUrl = uploaded.data.url;
        } else {
          toast.error("Image upload failed");
          return;
        }
      } catch (err) {
        toast.error("Image upload error");
        return;
      }
    }

    try {
      const res = await fetch("http://localhost:8000/api/v1/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description: String(formData.get("description") || "").trim() || undefined,
          image: imageUrl || undefined,
        }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        toast.error("Failed to create category", { description: errorData.message || "Unknown error" });
        return;
      }
      toast.success("Category created");
      setIsCreateOpen(false);
      fetchCategories();
    } catch (err) {
      toast.error("Network error creating category");
    }
  }

  async function updateCategory(id: string, updates: FormData) {
    const name = String(updates.get("name") || "").trim();
    if (!name) {
      toast.error("Name is required");
      return;
    }

    let imageUrl = activeCategory?.image || "";
    const imageFile = updates.get("imageFile") as File;
    if (imageFile && imageFile.size > 0) {
      const uploadFormData = new FormData();
      uploadFormData.append("file", imageFile);
      try {
        const res = await fetch("http://localhost:8000/api/v1/upload/image", {
          method: "POST",
          body: uploadFormData,
        });
        if (res.ok) {
          const uploaded = await res.json();
          imageUrl = uploaded.data.url;
        } else {
          toast.error("Image upload failed");
          return;
        }
      } catch (err) {
        toast.error("Image upload error");
        return;
      }
    }

    try {
      const res = await fetch(`http://localhost:8000/api/v1/categories/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description: String(updates.get("description") || "").trim() || undefined,
          image: imageUrl || undefined,
        }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        toast.error("Failed to update category", { description: errorData.message || "Unknown error" });
        return;
      }
      toast.success("Category updated");
      setActiveCategoryId(null);
      fetchCategories();
    } catch (err) {
      toast.error("Network error updating category");
    }
  }

  async function deleteCategory(id: string) {
    try {
      const res = await fetch(`http://localhost:8000/api/v1/categories/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const errorData = await res.json();
        toast.error("Failed to delete category", { description: errorData.message || "Unknown error" });
        return;
      }
      toast.success("Category deleted");
      setActiveCategoryId(null);
      fetchCategories();
    } catch (err) {
      toast.error("Network error deleting category");
    }
  }

  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Catalog"
        title="Categories"
        description="Manage category names, slugs, descriptions, images, and connected products."
        action="New category"
        onActionClick={() => setIsCreateOpen(true)}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <MetricCard
          label="Categories"
          value={String(metrics.total)}
          detail={isLoading ? "Loading..." : "Total categories"}
          icon={FolderTree}
        />
        <MetricCard
          label="Product links"
          value={String(metrics.linkedProducts)}
          detail="Products mapped"
          icon={Link2}
        />
        <MetricCard
          label="Category media"
          value={String(metrics.media)}
          detail="Hero images"
          icon={ImageIcon}
        />
      </div>

      <SectionCard
        title="Category structure"
        description="Search, filter, create, edit, and map products to categories."
      >
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-[1fr]">
            <div className="flex h-10 items-center gap-2 rounded-lg border border-border bg-background px-3">
              <Search className="size-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-8 border-0 px-0 focus-visible:ring-0"
                placeholder="Search name, slug, description..."
              />
            </div>
          </div>

          <div className="grid gap-3">
            {filteredCategories.map((category) => (
              <article
                key={category.id}
                className="grid gap-4 rounded-xl border border-border bg-background p-4 lg:grid-cols-[1.2fr_0.9fr_auto_auto]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary overflow-hidden text-secondary-foreground">
                    {category.image ? (
                      <img src={category.image} alt={category.name} className="h-full w-full object-cover" />
                    ) : (
                      <Tags className="size-5" />
                    )}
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
                </div>

                <div className="flex flex-wrap items-center gap-2 self-center">
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                    {category.productCount} products
                  </span>
                </div>

                <div className="flex items-center justify-end gap-2 self-center">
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

          {filteredCategories.length === 0 && !isLoading ? (
            <div className="rounded-xl border border-dashed border-border bg-background p-8 text-center">
              <p className="font-semibold text-foreground">No categories found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Adjust search or create a new category.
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

      {activeCategory && (
        <CategoryFormSheet
          key={activeCategory.id}
          mode="edit"
          category={activeCategory}
          open={Boolean(activeCategory)}
          onOpenChange={(open) => {
            if (!open) setActiveCategoryId(null);
          }}
          onDelete={deleteCategory}
          onUpdate={updateCategory}
        />
      )}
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
  onUpdate?: (id: string, updates: FormData) => void;
  open: boolean;
}) {
  const isEdit = mode === "edit" && category;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (!isEdit) {
      onSubmit?.(formData);
    } else {
      onUpdate?.(category.id, formData);
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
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
                Manage category fields.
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
                  <Field label="Slug (Auto-generated)" htmlFor={`${mode}-category-slug`}>
                    <Input
                      id={`${mode}-category-slug`}
                      defaultValue={category?.slug ?? ""}
                      placeholder="gut-health"
                      disabled
                      title="Slug is generated by the server"
                    />
                  </Field>
                </div>

                <Field label="Image" htmlFor={`${mode}-category-image`}>
                  <Input
                    id={`${mode}-category-image`}
                    name="imageFile"
                    type="file"
                    accept="image/*"
                  />
                  {category?.image && (
                    <div className="mt-2 text-sm text-muted-foreground">
                      Current: <a href={category.image} target="_blank" className="underline hover:text-foreground">View Image</a>
                    </div>
                  )}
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
              </Panel>

              {isEdit ? (
                <Panel title="Record metadata">
                  <DetailGrid
                    items={[
                      ["Category ID", category.id],
                      ["Created", formatDate(category.createdAt)],
                      ["Updated", formatDate(category.updatedAt)],
                      ["Products", String(category.productCount)],
                    ]}
                  />
                </Panel>
              ) : null}
            </div>

            <SheetFooter className="flex flex-col-reverse gap-3 border-t border-border px-6 py-4 sm:flex-row sm:justify-end">
              {isEdit ? (
                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => onDelete?.(category.id)}
                >
                  Delete
                </Button>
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

function formatDate(value: string) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(value));
  } catch(e) {
    return value;
  }
}
