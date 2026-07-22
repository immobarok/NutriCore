"use client";

import type { ReactNode } from "react";
import { useState, useEffect } from "react";
import {
  BadgeCheck,
  Boxes,
  ImageIcon,
  PackagePlus,
  Plus,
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
import { env } from "@/config/env";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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



export default function ProductsPage() {
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  const fetchProducts = () => {
    fetch(`${env.API_BASE_URL}/products`)
      .then(res => res.json())
      .then(data => setProducts(data?.data || []))
      .catch(console.error);
  };

  const fetchCategories = () => {
    fetch("http://localhost:8000/api/v1/categories")
      .then(res => res.json())
      .then(data => {
        // The endpoint returns { success: true, data: { success: true, data: [] } } due to the double wrapping
        if (data?.data?.data) {
          setCategories(data.data.data);
        } else if (data?.data && Array.isArray(data.data)) {
          setCategories(data.data);
        }
      })
      .catch(console.error);
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const safeProducts = Array.isArray(products) ? products : [];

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
            className="z-50 flex h-dvh w-full max-w-xl flex-col border-l border-border bg-background shadow-2xl sm:max-w-4xl"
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
              onSubmit={async (event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                
                const imageFile = formData.get('thumbnailImageFile') as File;
                const videoFile = formData.get('thumbnailVideoFile') as File;
                
                let imageUrl = '';
                let videoUrl = '';
                
                if (imageFile && imageFile.size > 0) {
                  const imgData = new FormData();
                  imgData.append('file', imageFile);
                  const res = await fetch('http://localhost:8000/api/v1/upload/image', { method: 'POST', body: imgData });
                  const data = await res.json();
                  imageUrl = data.url;
                }
                
                if (videoFile && videoFile.size > 0) {
                  const vidData = new FormData();
                  vidData.append('file', videoFile);
                  const res = await fetch('http://localhost:8000/api/v1/upload/video', { method: 'POST', body: vidData });
                  const data = await res.json();
                  videoUrl = data.url;
                }

                const payload = {
                  title: formData.get('title'),
                  slug: formData.get('slug'),
                  categoryId: formData.get('categoryId'),
                  badge: formData.get('badge') || undefined,
                  shortDescription: formData.get('shortDescription') || undefined,
                  description: formData.get('description'),
                  howToUse: formData.get('howToUse') || undefined,
                  price: parseFloat(formData.get('price') as string),
                  compareAtPrice: formData.get('compareAtPrice') ? parseFloat(formData.get('compareAtPrice') as string) : undefined,
                  stock: parseInt(formData.get('stock') as string) || 0,
                  isActive: formData.get('isActive') === 'on',
                  thumbnailImage: imageUrl,
                  thumbnailVideo: videoUrl || undefined,
                };

                const response = await fetch(`${env.API_BASE_URL}/products`, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(payload)
                });
                
                if(response.ok) {
                   setIsAddProductOpen(false);
                   fetchProducts();
                }
              }}
            >
              <ProductDetailsForm categories={categories} />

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
          value={safeProducts.length.toString()}
          detail={`${safeProducts.filter(p => p?.isActive).length} active`}
          icon={Boxes}
        />
        <MetricCard
          label="Low stock"
          value={safeProducts.filter(p => p?.stock < 10).length.toString()}
          detail="Needs action"
          icon={PackagePlus}
        />
        <MetricCard
          label="Media assets"
          value={safeProducts.reduce((acc, p) => acc + (p?.images?.length || 0) + (p?.thumbnailVideo ? 1 : 0) + (p?.thumbnailImage ? 1 : 0), 0).toString()}
          detail="Images/videos"
          icon={ImageIcon}
        />
        <MetricCard
          label="Avg rating"
          value={(safeProducts.reduce((acc, p) => acc + (p?.averageRating || 0), 0) / (safeProducts.length || 1)).toFixed(1)}
          detail={`${safeProducts.reduce((acc, p) => acc + (p?.totalReviews || 0), 0)} reviews`}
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
                {Array.isArray(products) && products.map((product) => (
                  <tr key={product.id} className="bg-muted/45">
                    <td className="rounded-l-xl px-3 py-4 font-semibold">
                      {product.title}
                    </td>
                    <td className="px-3 py-4 text-muted-foreground">
                      {product.category?.name || 'Uncategorized'}
                    </td>
                    <td className="px-3 py-4 font-bold">${product.price}</td>
                    <td className="px-3 py-4">{product.stock}</td>
                    <td className="rounded-r-xl px-3 py-4">
                      <StatusBadge>{product.isActive ? 'Active' : 'Draft'}</StatusBadge>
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

function ProductDetailsForm({ categories = [] }: { categories?: any[] }) {
  const [galleryImageCount, setGalleryImageCount] = useState(3);
  const [benefitCount, setBenefitCount] = useState(3);
  const [ingredientCount, setIngredientCount] = useState(3);
  const [timelineCount, setTimelineCount] = useState(3);
  const [descriptionBlockCount, setDescriptionBlockCount] = useState(2);
  const [competitorCount, setCompetitorCount] = useState(3);
  const [featureCount, setFeatureCount] = useState(3);
  const [offerCount, setOfferCount] = useState(3);

  return (
    <Tabs defaultValue="core" className="min-h-0 flex-1">
      <div className="border-b border-border px-6 py-3">
        <TabsList className="h-auto w-full flex-wrap justify-start">
          <TabsTrigger value="core">Core</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="comparison">Compare</TabsTrigger>
          <TabsTrigger value="commerce">Commerce</TabsTrigger>
        </TabsList>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
        <TabsContent value="core" className="m-0 space-y-6">
          <FormSection
            title="Product identity"
            description="Fields from Product and Category relations."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Product title" htmlFor="product-title">
                <Input
                  id="product-title"
                  name="title"
                  placeholder="Daily Microbiome Blend"
                  required
                />
              </Field>
              <Field label="Slug" htmlFor="product-slug">
                <Input
                  id="product-slug"
                  name="slug"
                  placeholder="daily-microbiome-blend"
                  required
                />
              </Field>
              <Field label="Category" htmlFor="product-category-id">
                <Select name="categoryId" required>
                  <SelectTrigger id="product-category-id" className="h-8 w-full">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent style={{ zIndex: 99999 }}>
                    {categories.length > 0 ? (
                      categories.map(category => (
                        <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                      ))
                    ) : (
                      <SelectItem value="empty">No categories found</SelectItem>
                    )}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Badge" htmlFor="product-badge">
                <Input
                  id="product-badge"
                  name="badge"
                  placeholder="Clinically Studied"
                />
              </Field>
            </div>

            <Field label="Short description" htmlFor="product-short-description">
              <Textarea
                id="product-short-description"
                name="shortDescription"
                placeholder="Brief text for product cards and previews."
              />
            </Field>

            <Field label="Main description" htmlFor="product-description">
              <Textarea
                id="product-description"
                name="description"
                className="min-h-40"
                placeholder="Main HTML or markdown product description."
                required
              />
            </Field>

            <Field label="How to use" htmlFor="product-how-to-use">
              <Textarea
                id="product-how-to-use"
                name="howToUse"
                placeholder="Dosage, timing, usage guidance, and notes."
              />
            </Field>
          </FormSection>

          <FormSection title="Pricing and inventory">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Price" htmlFor="product-price">
                <Input
                  id="product-price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="48.00"
                  required
                />
              </Field>
              <Field label="Compare-at price" htmlFor="product-compare-price">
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
                  defaultValue="0"
                />
              </Field>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 mt-4">
              <div>
                <Label htmlFor="product-active">Active product</Label>
                <p className="mt-1 text-xs text-muted-foreground">
                  Show this product in the storefront catalog.
                </p>
              </div>
              <Switch id="product-active" name="isActive" defaultChecked />
            </div>
          </FormSection>
        </TabsContent>

        <TabsContent value="media" className="m-0 space-y-6">
          <FormSection
            title="Primary media"
            description="Fields from Product.thumbnailImage and Product.thumbnailVideo."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Thumbnail image" htmlFor="product-thumbnail">
                <Input
                  id="product-thumbnail"
                  name="thumbnailImageFile"
                  type="file"
                  accept="image/*"
                  required
                />
              </Field>
              <Field label="Thumbnail video" htmlFor="product-video">
                <Input
                  id="product-video"
                  name="thumbnailVideoFile"
                  type="file"
                  accept="video/*"
                />
              </Field>
            </div>
          </FormSection>

          <RepeaterSection
            title="Gallery images"
            description="ProductImage rows: url, alt text, and sort order."
            buttonLabel="Add gallery image"
            onAdd={() => setGalleryImageCount((count) => count + 1)}
          >
            {Array.from({ length: galleryImageCount }, (_, index) => (
              <RepeaterCard key={index} title={`Image ${index + 1}`}>
                <div className="grid gap-4 sm:grid-cols-[1fr_1fr_120px]">
                  <Field
                    label="Image URL"
                    htmlFor={`product-image-${index}-url`}
                  >
                    <Input
                      id={`product-image-${index}-url`}
                      name={`images.${index}.url`}
                      placeholder="/images/product-gallery.png"
                    />
                  </Field>
                  <Field label="Alt text" htmlFor={`product-image-${index}-alt`}>
                    <Input
                      id={`product-image-${index}-alt`}
                      name={`images.${index}.alt`}
                      placeholder="Bottle and capsule pack"
                    />
                  </Field>
                  <Field label="Order" htmlFor={`product-image-${index}-order`}>
                    <Input
                      id={`product-image-${index}-order`}
                      name={`images.${index}.order`}
                      type="number"
                      min="0"
                      defaultValue={index}
                    />
                  </Field>
                </div>
              </RepeaterCard>
            ))}
          </RepeaterSection>
        </TabsContent>

        <TabsContent value="content" className="m-0 space-y-6">
          <RepeaterSection
            title="Benefits"
            description="ProductBenefit rows for the detail page."
            buttonLabel="Add benefit"
            onAdd={() => setBenefitCount((count) => count + 1)}
          >
            {Array.from({ length: benefitCount }, (_, index) => (
              <RepeaterCard key={index} title={`Benefit ${index + 1}`}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Title" htmlFor={`benefit-${index}-title`}>
                    <Input
                      id={`benefit-${index}-title`}
                      name={`benefits.${index}.title`}
                      placeholder="Sustained Energy"
                    />
                  </Field>
                  <Field label="Icon" htmlFor={`benefit-${index}-icon`}>
                    <Input
                      id={`benefit-${index}-icon`}
                      name={`benefits.${index}.icon`}
                      placeholder="Zap or /icons/energy.svg"
                    />
                  </Field>
                </div>
                <Field
                  label="Description"
                  htmlFor={`benefit-${index}-description`}
                >
                  <Textarea
                    id={`benefit-${index}-description`}
                    name={`benefits.${index}.description`}
                    placeholder="Explain the customer benefit."
                  />
                </Field>
              </RepeaterCard>
            ))}
          </RepeaterSection>

          <RepeaterSection
            title="Ingredients"
            description="Ingredient rows including molecular imagery and activation timeline."
            buttonLabel="Add ingredient"
            onAdd={() => setIngredientCount((count) => count + 1)}
          >
            {Array.from({ length: ingredientCount }, (_, index) => (
              <RepeaterCard key={index} title={`Ingredient ${index + 1}`}>
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field label="Name" htmlFor={`ingredient-${index}-name`}>
                    <Input
                      id={`ingredient-${index}-name`}
                      name={`ingredients.${index}.name`}
                      placeholder="SoWell Methylliberine"
                    />
                  </Field>
                  <Field
                    label="Molecular image"
                    htmlFor={`ingredient-${index}-molecular-image`}
                  >
                    <Input
                      id={`ingredient-${index}-molecular-image`}
                      name={`ingredients.${index}.molecularImage`}
                      placeholder="/images/molecule.svg"
                    />
                  </Field>
                  <Field
                    label="Activation timeline"
                    htmlFor={`ingredient-${index}-activation`}
                  >
                    <Input
                      id={`ingredient-${index}-activation`}
                      name={`ingredients.${index}.activationTimeline`}
                      placeholder="Reaches peak efficacy within 1 hour"
                    />
                  </Field>
                </div>
                <Field
                  label="Description"
                  htmlFor={`ingredient-${index}-description`}
                >
                  <Textarea
                    id={`ingredient-${index}-description`}
                    name={`ingredients.${index}.description`}
                    placeholder="Describe the ingredient and its role."
                  />
                </Field>
              </RepeaterCard>
            ))}
          </RepeaterSection>

          <RepeaterSection
            title="Time-based benefits"
            description="Week or day milestones for the detail page timeline."
            buttonLabel="Add timeline item"
            onAdd={() => setTimelineCount((count) => count + 1)}
          >
            {Array.from({ length: timelineCount }, (_, index) => (
              <RepeaterCard key={index} title={`Timeline item ${index + 1}`}>
                <div className="grid gap-4 sm:grid-cols-[120px_1fr_120px]">
                  <Field label="Label" htmlFor={`timeline-${index}-label`}>
                    <Input
                      id={`timeline-${index}-label`}
                      name={`timeBasedBenefits.${index}.weekLabel`}
                      placeholder="Week 1"
                    />
                  </Field>
                  <Field label="Title" htmlFor={`timeline-${index}-title`}>
                    <Input
                      id={`timeline-${index}-title`}
                      name={`timeBasedBenefits.${index}.title`}
                      placeholder="Noticeable focus support"
                    />
                  </Field>
                  <Field label="Order" htmlFor={`timeline-${index}-order`}>
                    <Input
                      id={`timeline-${index}-order`}
                      name={`timeBasedBenefits.${index}.order`}
                      type="number"
                      min="0"
                      defaultValue={index}
                    />
                  </Field>
                </div>
                <Field
                  label="Description"
                  htmlFor={`timeline-${index}-description`}
                >
                  <Textarea
                    id={`timeline-${index}-description`}
                    name={`timeBasedBenefits.${index}.description`}
                    placeholder="Describe what the customer can expect."
                  />
                </Field>
              </RepeaterCard>
            ))}
          </RepeaterSection>

          <RepeaterSection
            title="Additional descriptions"
            description="Icon and text blocks for extra product detail sections."
            buttonLabel="Add description block"
            onAdd={() => setDescriptionBlockCount((count) => count + 1)}
          >
            {Array.from({ length: descriptionBlockCount }, (_, index) => (
              <RepeaterCard key={index} title={`Description block ${index + 1}`}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Icon"
                    htmlFor={`additional-description-${index}-icon`}
                  >
                    <Input
                      id={`additional-description-${index}-icon`}
                      name={`additionalDescriptions.${index}.icon`}
                      placeholder="Shield or /icons/shield.svg"
                    />
                  </Field>
                  <Field
                    label="Title"
                    htmlFor={`additional-description-${index}-title`}
                  >
                    <Input
                      id={`additional-description-${index}-title`}
                      name={`additionalDescriptions.${index}.title`}
                      placeholder="Clinically backed"
                    />
                  </Field>
                </div>
                <Field
                  label="Description"
                  htmlFor={`additional-description-${index}-description`}
                >
                  <Textarea
                    id={`additional-description-${index}-description`}
                    name={`additionalDescriptions.${index}.description`}
                    placeholder="Add supporting text for this block."
                  />
                </Field>
              </RepeaterCard>
            ))}
          </RepeaterSection>
        </TabsContent>

        <TabsContent value="comparison" className="m-0 space-y-6">
          <FormSection
            title="Comparison table"
            description="ProductComparison with competitor columns, feature rows, and matrix values."
          >
            <RepeaterCard title="Competitors">
              {Array.from({ length: competitorCount }, (_, index) => (
                <div
                  key={index}
                  className="grid gap-4 border-b border-border pb-4 last:border-b-0 last:pb-0 sm:grid-cols-[1fr_1fr_120px]"
                >
                  <Field
                    label={`Competitor ${index + 1}`}
                    htmlFor={`comparison-competitor-${index}-name`}
                  >
                    <Input
                      id={`comparison-competitor-${index}-name`}
                      name={`comparison.competitors.${index}.name`}
                      placeholder="Energy Drinks"
                    />
                  </Field>
                  <Field
                    label="Logo"
                    htmlFor={`comparison-competitor-${index}-logo`}
                  >
                    <Input
                      id={`comparison-competitor-${index}-logo`}
                      name={`comparison.competitors.${index}.logo`}
                      placeholder="/logos/energy.svg"
                    />
                  </Field>
                  <Field
                    label="Order"
                    htmlFor={`comparison-competitor-${index}-order`}
                  >
                    <Input
                      id={`comparison-competitor-${index}-order`}
                      name={`comparison.competitors.${index}.order`}
                      type="number"
                      min="0"
                      defaultValue={index}
                    />
                  </Field>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => setCompetitorCount((count) => count + 1)}
              >
                <Plus className="size-4" />
                Add competitor
              </Button>
            </RepeaterCard>

            <RepeaterCard title="Feature matrix">
              {Array.from({ length: featureCount }, (_, featureIndex) => (
                <div
                  key={featureIndex}
                  className="grid gap-4 border-b border-border pb-4 last:border-b-0 last:pb-0 lg:grid-cols-[1fr_120px_1fr]"
                >
                  <Field
                    label={`Feature ${featureIndex + 1}`}
                    htmlFor={`comparison-feature-${featureIndex}-name`}
                  >
                    <Input
                      id={`comparison-feature-${featureIndex}-name`}
                      name={`comparison.features.${featureIndex}.name`}
                      placeholder="Fast-acting energy within 1 hour"
                    />
                  </Field>
                  <Field
                    label="Order"
                    htmlFor={`comparison-feature-${featureIndex}-order`}
                  >
                    <Input
                      id={`comparison-feature-${featureIndex}-order`}
                      name={`comparison.features.${featureIndex}.order`}
                      type="number"
                      min="0"
                      defaultValue={featureIndex}
                    />
                  </Field>
                  <div className="grid gap-2">
                    <Label>Feature availability</Label>
                    <div className="grid gap-2 rounded-lg border border-border bg-background p-3">
                      {Array.from(
                        { length: competitorCount },
                        (_, competitorIndex) => (
                        <ToggleRow
                          key={competitorIndex}
                          id={`comparison-value-${featureIndex}-${competitorIndex}`}
                          label={`Competitor ${competitorIndex + 1}`}
                          name={`comparison.values.${featureIndex}.${competitorIndex}.hasFeature`}
                        />
                        ),
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => setFeatureCount((count) => count + 1)}
              >
                <Plus className="size-4" />
                Add feature
              </Button>
            </RepeaterCard>
          </FormSection>
        </TabsContent>

        <TabsContent value="commerce" className="m-0 space-y-6">
          <FormSection
            title="Offer assignment"
            description="ProductOffer links existing product discounts to this product."
          >
            {Array.from({ length: offerCount }, (_, index) => (
              <div
                key={index}
                className="grid gap-4 rounded-lg border border-border bg-card p-4 sm:grid-cols-[1fr_auto]"
              >
                <Field label={`Offer ${index + 1}`} htmlFor={`offer-${index}`}>
                  <Select name={`offers.${index}.offerId`}>
                    <SelectTrigger id={`offer-${index}`} className="h-8 w-full">
                      <SelectValue placeholder="Select offer" />
                    </SelectTrigger>
                    <SelectContent style={{ zIndex: 99999 }}>
                      <SelectItem value="summer-sale">Summer Sale</SelectItem>
                      <SelectItem value="bundle-boost">Bundle Boost</SelectItem>
                      <SelectItem value="focus20">FOCUS20</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <ToggleRow
                  id={`offer-${index}-enabled`}
                  label="Assign"
                  name={`offers.${index}.enabled`}
                />
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => setOfferCount((count) => count + 1)}
            >
              <Plus className="size-4" />
              Add offer assignment
            </Button>
          </FormSection>

          <FormSection
            title="Admin notes"
            description="Non-schema helper fields for preparing database writes."
          >
            <Field label="Source product id" htmlFor="source-product-id">
              <Input
                id="source-product-id"
                name="sourceProductId"
                placeholder="Use when duplicating an existing product"
              />
            </Field>
            <Field label="Publishing notes" htmlFor="publishing-notes">
              <Textarea
                id="publishing-notes"
                name="publishingNotes"
                placeholder="Internal launch notes, content gaps, or media tasks."
              />
            </Field>
          </FormSection>
        </TabsContent>
      </div>
    </Tabs>
  );
}

function FormSection({
  children,
  description,
  title,
}: {
  children: ReactNode;
  description?: string;
  title: string;
}) {
  return (
    <section className="space-y-4 rounded-xl border border-border bg-card/60 p-4">
      <div>
        <h3 className="text-base font-bold text-foreground">{title}</h3>
        {description ? (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function RepeaterSection({
  buttonLabel,
  children,
  description,
  onAdd,
  title,
}: {
  buttonLabel: string;
  children: ReactNode;
  description: string;
  onAdd: () => void;
  title: string;
}) {
  return (
    <FormSection title={title} description={description}>
      <div className="space-y-4">{children}</div>
      <Button type="button" variant="outline" className="w-full" onClick={onAdd}>
        <Plus className="size-4" />
        {buttonLabel}
      </Button>
    </FormSection>
  );
}

function RepeaterCard({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  return (
    <div className="space-y-4 rounded-lg border border-border bg-background p-4">
      <p className="text-sm font-semibold text-foreground">{title}</p>
      {children}
    </div>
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

function ToggleRow({
  id,
  label,
  name,
}: {
  id: string;
  label: string;
  name: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Label htmlFor={id} className="text-sm text-muted-foreground">
        {label}
      </Label>
      <Switch id={id} name={name} />
    </div>
  );
}
