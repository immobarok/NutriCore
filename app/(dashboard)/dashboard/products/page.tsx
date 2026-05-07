"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import {
  BadgeCheck,
  Boxes,
  ImageIcon,
  PackagePlus,
  Star,
  X,
} from "lucide-react";

import {
  AdminPageHeader,
  AdminShell,
  MetricCard,
  SectionCard,
  StatusBadge,
} from "../_components/admin-ui";
import { Button } from "@/components/ui/button";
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

const products = [
  ["AM-02 Focus Capsules", "Cognitive Energy", "$64.00", "128", "Active"],
  ["Daily Microbiome Blend", "Gut Health", "$48.00", "42", "Active"],
  ["Recovery Greens Pack", "Nutrition", "$39.00", "16", "Low stock"],
  ["Sleep Reset Sachets", "Recovery", "$52.00", "0", "Draft"],
];

export default function ProductsPage() {
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);

  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Catalog"
        title="Products"
        description="Manage product identity, pricing, stock, media, ratings, status, and offer assignment from one static control surface."
        action="Add product"
        onActionClick={() => setIsAddProductOpen(true)}
      />

      <Sheet open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
        <SheetPortal>
          <SheetOverlay className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" />
          <SheetContent
            side="right"
            className="z-50 flex h-dvh w-full max-w-xl flex-col border-l border-border bg-background shadow-2xl sm:max-w-2xl"
          >
            <SheetHeader className="flex flex-row items-start justify-between gap-4 border-b border-border px-6 py-5">
              <div>
                <SheetTitle className="text-2xl font-bold text-foreground">
                  Add product
                </SheetTitle>
                <SheetDescription className="mt-1 text-sm text-muted-foreground">
                  Enter the product details, pricing, inventory, media, and
                  visibility.
                </SheetDescription>
              </div>
              <SheetClose asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close add product sheet"
                >
                  <X className="size-4" />
                </Button>
              </SheetClose>
            </SheetHeader>

            <form
              className="flex min-h-0 flex-1 flex-col"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Product title" htmlFor="product-title">
                    <Input
                      id="product-title"
                      name="title"
                      placeholder="Daily Microbiome Blend"
                    />
                  </Field>
                  <Field label="Slug" htmlFor="product-slug">
                    <Input
                      id="product-slug"
                      name="slug"
                      placeholder="daily-microbiome-blend"
                    />
                  </Field>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Category" htmlFor="product-category">
                    <Select name="category">
                      <SelectTrigger
                        id="product-category"
                        className="h-8 w-full"
                      >
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gut-health">Gut Health</SelectItem>
                        <SelectItem value="cognitive-energy">Cognitive Energy</SelectItem>
                        <SelectItem value="nutrition">Nutrition</SelectItem>
                        <SelectItem value="recovery">Recovery</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Badge" htmlFor="product-badge">
                    <Input
                      id="product-badge"
                      name="badge"
                      placeholder="Best seller"
                    />
                  </Field>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <Field label="Price" htmlFor="product-price">
                    <Input
                      id="product-price"
                      name="price"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="48.00"
                    />
                  </Field>
                  <Field label="Compare price" htmlFor="product-compare-price">
                    <Input
                      id="product-compare-price"
                      name="compareAtPrice"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="58.00"
                    />
                  </Field>
                  <Field label="Stock" htmlFor="product-stock">
                    <Input
                      id="product-stock"
                      name="stock"
                      type="number"
                      min="0"
                      placeholder="42"
                    />
                  </Field>
                </div>

                <Field label="Short description" htmlFor="product-short-description">
                  <Input
                    id="product-short-description"
                    name="shortDescription"
                    placeholder="Clinically informed daily probiotic support."
                  />
                </Field>

                <Field label="Product details" htmlFor="product-details">
                  <Textarea
                    id="product-details"
                    name="details"
                    className="min-h-32"
                    placeholder="Describe benefits, ingredients, dosage, usage guidance, and product notes."
                  />
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Thumbnail image URL" htmlFor="product-thumbnail">
                    <Input
                      id="product-thumbnail"
                      name="thumbnail"
                      placeholder="/images/product.png"
                    />
                  </Field>
                  <Field label="Video URL" htmlFor="product-video">
                    <Input
                      id="product-video"
                      name="video"
                      placeholder="/videos/product.mp4"
                    />
                  </Field>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3">
                  <div>
                    <Label htmlFor="product-active">Active product</Label>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Show this product in the storefront catalog.
                    </p>
                  </div>
                  <Switch id="product-active" name="active" defaultChecked />
                </div>
              </div>

              <SheetFooter className="flex flex-col-reverse gap-3 border-t border-border px-6 py-4 sm:flex-row sm:justify-end">
                <SheetClose asChild>
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </SheetClose>
                <Button type="submit">Save product</Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </SheetPortal>
      </Sheet>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total products"
          value="86"
          detail="74 active"
          icon={Boxes}
        />
        <MetricCard
          label="Low stock"
          value="12"
          detail="Needs action"
          icon={PackagePlus}
        />
        <MetricCard
          label="Media assets"
          value="248"
          detail="Images/videos"
          icon={ImageIcon}
        />
        <MetricCard
          label="Avg rating"
          value="4.8"
          detail="312 reviews"
          icon={Star}
        />
      </div>

      <section className="grid gap-6 xl:grid-cols-[1.35fr_0.75fr]">
        <SectionCard
          title="Product list"
          description="Static table structure for products, categories, stock, price, and visibility."
          action="Export"
          actionHref="/dashboard/products?action=export"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-separate border-spacing-y-2 text-left text-sm">
              <thead className="text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-3 py-2">Product</th>
                  <th className="px-3 py-2">Category</th>
                  <th className="px-3 py-2">Price</th>
                  <th className="px-3 py-2">Stock</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {products.map(([name, category, price, stock, status]) => (
                  <tr key={name} className="bg-muted/45">
                    <td className="rounded-l-xl px-3 py-4 font-semibold">
                      {name}
                    </td>
                    <td className="px-3 py-4 text-muted-foreground">
                      {category}
                    </td>
                    <td className="px-3 py-4 font-bold">{price}</td>
                    <td className="px-3 py-4">{stock}</td>
                    <td className="rounded-r-xl px-3 py-4">
                      <StatusBadge>{status}</StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <SectionCard
          title="Product editor"
          description="Fields mapped from the Product model."
        >
          <div className="grid gap-3">
            {[
              "Title, slug, badge, active state",
              "Description and short description",
              "Price, compare-at price, stock",
              "Thumbnail image, video, gallery order",
              "Category relation and offer relation",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl bg-background p-4"
              >
                <BadgeCheck className="size-5 text-primary" />
                <span className="text-sm font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>
    </AdminShell>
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
