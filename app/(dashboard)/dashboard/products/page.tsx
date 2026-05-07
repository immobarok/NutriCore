import { BadgeCheck, Boxes, ImageIcon, PackagePlus, Star } from "lucide-react";

import {
  AdminPageHeader,
  AdminShell,
  MetricCard,
  SectionCard,
  StatusBadge,
} from "../_components/admin-ui";

const products = [
  ["AM-02 Focus Capsules", "Cognitive Energy", "$64.00", "128", "Active"],
  ["Daily Microbiome Blend", "Gut Health", "$48.00", "42", "Active"],
  ["Recovery Greens Pack", "Nutrition", "$39.00", "16", "Low stock"],
  ["Sleep Reset Sachets", "Recovery", "$52.00", "0", "Draft"],
];

export default function ProductsPage() {
  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Catalog"
        title="Products"
        description="Manage product identity, pricing, stock, media, ratings, status, and offer assignment from one static control surface."
        action="Add product"
        actionHref="/dashboard/products?action=add-product"
      />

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
