import { env } from "@/config/env";

export interface ProductBadge {
  text: string;
  variant: "bestseller" | "new";
}

export interface HomeProduct {
  slug: string;
  code: string;
  name: string;
  badge?: ProductBadge;
  videoSrc: {
    mp4: string;
    ts?: string;
  };
  poster?: string;
  price: string;
  buttonVariant: "dark" | "light";
}

export interface ShopProduct {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  price: string;
  originalPrice?: string;
  priceNote: string;
  badge: string | null;
  image: string;
  video: string;
  category: string;
  tags: string[];
  rating: number;
  reviews: string;
  description: string;
}

export interface DetailedProduct {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  image: string;
  rating: number;
  reviewCount: string;
  reviewLink: string;
  description: string;
  price: string;
  originalBundlePrice: string | null;
  bundlePrice: string | null;
  badge: string | null;
  videoSrc: { mp4: string };
  images: string[];
  benefits: string[];
  bundleImage: string | null;
}

export const DEFAULT_PRODUCTS = [
  {
    id: "ds-01",
    slug: "ds-01",
    code: "DS-01®",
    name: "DS-01® Daily Synbiotic",
    subtitle: "24-Strain Probiotic + Prebiotic",
    shortDescription: "2-in-1 probiotic + prebiotic formulated with 24 clinically studied strains for gastrointestinal and whole-body health.",
    description: "Formulated with 24 clinically and scientifically studied probiotic strains and non-fermenting prebiotic outer capsule to support digestive, gut barrier, heart, and skin health.",
    price: "$49.99",
    originalPrice: "$59.99",
    priceNote: "per month",
    badge: "BESTSELLER",
    badgeVariant: "bestseller" as const,
    image: "/images/banner-1.png",
    video: "/videos/ds-01.webm",
    category: "Gut Health",
    tags: ["Probiotic", "Gut Health", "Best Seller"],
    rating: 4.9,
    reviews: "12,450",
    buttonVariant: "dark" as const,
    videoSrc: { mp4: "/videos/ds-01.webm", ts: "/videos/ds-01.webm" },
    poster: "/images/banner-1.png",
    images: ["/images/banner-1.png", "/images/banner-1.png", "/images/banner-1.png"],
    benefits: [
      "Supports smooth, easy digestion & bloating relief",
      "Reinforces gut barrier integrity and nutrient absorption",
      "Promotes healthy skin and cardiovascular wellness",
      "Dermatological support for clear, radiant skin",
    ],
  },
  {
    id: "dm-02",
    slug: "dm-02",
    code: "DM-02™",
    name: "DM-02™ Daily Multivitamin",
    subtitle: "Cellular Energy & Immune Support",
    shortDescription: "Precision-formulated daily multivitamin to support cellular energy, immunity, and overall health.",
    description: "A comprehensive daily micronutrient formula featuring bioavailable vitamins, essential minerals, and antioxidant botanicals.",
    price: "$54.99",
    originalPrice: "$64.99",
    priceNote: "per month",
    badge: "NEW",
    badgeVariant: "new" as const,
    image: "/images/banner-1.png",
    video: "/videos/ds-01.webm",
    category: "Nutrition",
    tags: ["Multivitamin", "Energy", "New"],
    rating: 4.8,
    reviews: "3,820",
    buttonVariant: "dark" as const,
    videoSrc: { mp4: "/videos/ds-01.webm", ts: "/videos/ds-01.webm" },
    poster: "/images/banner-1.png",
    images: ["/images/banner-1.png", "/images/banner-1.png", "/images/banner-1.png"],
    benefits: [
      "Enhances natural mitochondrial cellular energy",
      "Bioavailable active folate, B12, and vitamin D3",
      "Supports daily immune system resilience",
      "Targeted micronutrient absorption system",
    ],
  },
  {
    id: "pds-08",
    slug: "pds-08",
    code: "PDS-08®",
    name: "PDS-08® Pediatric Synbiotic",
    subtitle: "Kids + Teens Microbiome Support",
    shortDescription: "Formulated for kids + teens (ages 3-17) with 9 probiotic strains and prebiotic fiber.",
    description: "Pediatric-studied synbiotic containing 9 clinically documented probiotic strains with 6 grams of soluble fiber per serving to support digestive regularity and skin health in growing children.",
    price: "$39.99",
    originalPrice: "$45.00",
    priceNote: "per month",
    badge: "CLINICALLY STUDIED",
    badgeVariant: "new" as const,
    image: "/images/banner-1.png",
    video: "/videos/ds-01.webm",
    category: "Gut Health",
    tags: ["Pediatric", "Gut Health", "Kids"],
    rating: 4.9,
    reviews: "5,110",
    buttonVariant: "dark" as const,
    videoSrc: { mp4: "/videos/ds-01.webm", ts: "/videos/ds-01.webm" },
    poster: "/images/banner-1.png",
    images: ["/images/banner-1.png", "/images/banner-1.png", "/images/banner-1.png"],
    benefits: [
      "Supports daily bowel regularity without cramping",
      "Promotes respiratory and immune health",
      "Easy-to-take sugar-free powder sachets",
      "Gentle on pediatric digestive systems",
    ],
  },
  {
    id: "vs-01",
    slug: "vs-01",
    code: "VS-01™",
    name: "VS-01™ Vaginal Synbiotic",
    subtitle: "Vaginal & Urogenital Health",
    shortDescription: "Formulated with 3 clinically studied lactobacilli strains to support a healthy vaginal microbiome.",
    description: "Targeted synbiotic formula designed specifically for female vaginal microbiome balance, pH optimization, and urogenital comfort.",
    price: "$44.99",
    originalPrice: "$52.00",
    priceNote: "per month",
    badge: "POPULAR",
    badgeVariant: "bestseller" as const,
    image: "/images/banner-1.png",
    video: "/videos/ds-01.webm",
    category: "Gut Health",
    tags: ["Women's Health", "Synbiotic"],
    rating: 4.9,
    reviews: "4,290",
    buttonVariant: "dark" as const,
    videoSrc: { mp4: "/videos/ds-01.webm", ts: "/videos/ds-01.webm" },
    poster: "/images/banner-1.png",
    images: ["/images/banner-1.png", "/images/banner-1.png", "/images/banner-1.png"],
    benefits: [
      "Optimizes healthy vaginal pH and microflora balance",
      "Reduces occasional odor, discomfort, and imbalance",
      "Clinically validated lactobacilli strain combination",
    ],
  },
  {
    id: "gut-reset",
    slug: "gut-reset",
    code: "RESET-30",
    name: "NutriCore Daily Gut Reset",
    subtitle: "30-Day Gut Transformation",
    shortDescription: "Complete 30-day gut health reset bundle combining synbiotics and targeted botanical extracts.",
    description: "Our complete gut protocol combining DS-01® Synbiotic with digestive enzymes and soothing gut mucosa botanicals for rapid relief.",
    price: "$59.99",
    originalPrice: "$75.00",
    priceNote: "one-time",
    badge: "BUNDLE",
    badgeVariant: "new" as const,
    image: "/images/banner-1.png",
    video: "/videos/ds-01.webm",
    category: "Bundles",
    tags: ["Bundle", "Gut Health", "Reset"],
    rating: 4.8,
    reviews: "2,150",
    buttonVariant: "dark" as const,
    videoSrc: { mp4: "/videos/ds-01.webm", ts: "/videos/ds-01.webm" },
    poster: "/images/banner-1.png",
    images: ["/images/banner-1.png", "/images/banner-1.png", "/images/banner-1.png"],
    benefits: [
      "Full 30-day supply of synbiotic + digestive support",
      "Includes daily gut wellness protocol guidebook",
      "Soothes occasional bloating and stomach discomfort",
    ],
  },
  {
    id: "cognitive-flow",
    slug: "cognitive-flow",
    code: "FLOW-01",
    name: "NutriCore Cognitive Flow",
    subtitle: "Mental Focus & Stress Support",
    shortDescription: "Nootropic supplement formulated for focus, mental clarity, and stress management.",
    description: "Scientifically formulated with adaptogens, mushroom extracts, and L-theanine to sharpen focus and support calm concentration.",
    price: "$49.99",
    originalPrice: "$59.99",
    priceNote: "per month",
    badge: "NEW",
    badgeVariant: "new" as const,
    image: "/images/banner-1.png",
    video: "/videos/ds-01.webm",
    category: "Cognitive",
    tags: ["Cognitive", "Focus", "Energy"],
    rating: 4.7,
    reviews: "1,840",
    buttonVariant: "dark" as const,
    videoSrc: { mp4: "/videos/ds-01.webm", ts: "/videos/ds-01.webm" },
    poster: "/images/banner-1.png",
    images: ["/images/banner-1.png", "/images/banner-1.png", "/images/banner-1.png"],
    benefits: [
      "Sustained mental energy without jitters or crashes",
      "Enhances memory retention and executive function",
      "Adaptogenic stress resilience for busy days",
    ],
  },
];

export async function getHomeProducts(): Promise<HomeProduct[]> {
  try {
    const apiBase = env.API_BASE_URL || "http://localhost:8000/api/v1";
    const res = await fetch(`${apiBase}/products`, { next: { revalidate: 0 } });
    if (res.ok) {
      const responseObj = await res.json();
      const apiProducts = Array.isArray(responseObj.data)
        ? responseObj.data
        : Array.isArray(responseObj)
        ? responseObj
        : [];
      if (apiProducts.length > 0) {
        return apiProducts.slice(0, 4).map((p: any) => ({
          slug: p.slug || p.id,
          code: p.badge || p.title,
          name: p.title,
          badge: p.badge ? { text: p.badge, variant: "new" as const } : undefined,
          videoSrc: p.thumbnailVideo ? { mp4: p.thumbnailVideo, ts: p.thumbnailVideo } : { mp4: "/videos/ds-01.webm" },
          poster: p.thumbnailImage || "/images/banner-1.png",
          price: typeof p.price === "string" && p.price.startsWith("$") ? p.price : `$${p.price}`,
          buttonVariant: "dark" as const,
        }));
      }
    }
  } catch (err) {
    console.error("Error fetching home products from API:", err);
  }

  return DEFAULT_PRODUCTS.slice(0, 4).map((p) => ({
    slug: p.slug,
    code: p.code,
    name: p.name,
    badge: p.badge ? { text: p.badge, variant: p.badgeVariant } : undefined,
    videoSrc: p.videoSrc,
    poster: p.poster,
    price: p.price,
    buttonVariant: p.buttonVariant,
  }));
}

export async function getShopProducts(): Promise<ShopProduct[]> {
  try {
    const apiBase = env.API_BASE_URL || "http://localhost:8000/api/v1";
    const res = await fetch(`${apiBase}/products`, { next: { revalidate: 0 } });
    if (res.ok) {
      const responseObj = await res.json();
      const apiProducts = Array.isArray(responseObj.data)
        ? responseObj.data
        : Array.isArray(responseObj)
        ? responseObj
        : [];
      if (apiProducts.length > 0) {
        return apiProducts.map((p: any) => ({
          id: p.slug || p.id,
          code: p.badge || p.title,
          name: p.title,
          subtitle: p.shortDescription || p.category?.name || "Product",
          price: typeof p.price === "string" && p.price.startsWith("$") ? p.price : `$${p.price}`,
          originalPrice: p.originalPrice ? (typeof p.originalPrice === "string" && p.originalPrice.startsWith("$") ? p.originalPrice : `$${p.originalPrice}`) : undefined,
          priceNote: p.priceNote || "per month",
          badge: p.badge || null,
          image: p.thumbnailImage || "/images/banner-1.png",
          video: p.thumbnailVideo || "/videos/ds-01.webm",
          category: p.category?.name || "Gut Health",
          tags: p.tags || [],
          rating: p.averageRating || 4.9,
          reviews: p.totalReviews?.toString() || "1,200",
          description: p.description || p.shortDescription || "",
        }));
      }
    }
  } catch (err) {
    console.error("Error fetching shop products from API:", err);
  }

  return DEFAULT_PRODUCTS.map((p) => ({
    id: p.slug,
    code: p.code,
    name: p.name,
    subtitle: p.subtitle,
    price: p.price,
    originalPrice: p.originalPrice,
    priceNote: p.priceNote,
    badge: p.badge,
    image: p.image,
    video: p.video,
    category: p.category,
    tags: p.tags,
    rating: p.rating,
    reviews: p.reviews,
    description: p.description,
  }));
}

export async function getProductBySlug(slug?: string): Promise<DetailedProduct | null> {
  const cleanSlug = typeof slug === "string" ? slug : String(slug || "");

  if (cleanSlug) {
    try {
      const apiBase = env.API_BASE_URL || "http://localhost:8000/api/v1";
      const res = await fetch(`${apiBase}/products/${cleanSlug}`, { next: { revalidate: 0 } });
      if (res.ok) {
        const responseObj = await res.json();
        const p = responseObj.data || responseObj;
        if (p && (p.title || p.name)) {
          return {
            id: p.slug || cleanSlug,
            code: p.badge || p.title,
            name: p.title,
            subtitle: p.shortDescription || p.category?.name || "Product",
            image: p.thumbnailImage || "/images/banner-1.png",
            rating: p.averageRating || 4.9,
            reviewCount: p.totalReviews?.toString() || "12,450",
            reviewLink: "#reviews",
            description: p.description || p.shortDescription || "",
            price: typeof p.price === "string" && p.price.startsWith("$") ? p.price : `$${p.price}`,
            originalBundlePrice: null,
            bundlePrice: null,
            badge: p.badge || null,
            videoSrc: p.thumbnailVideo ? { mp4: p.thumbnailVideo } : { mp4: "/videos/ds-01.webm" },
            images: p.images && p.images.length > 0
              ? p.images.map((img: any) => typeof img === "string" ? img : img.url)
              : [p.thumbnailImage || "/images/banner-1.png"],
            benefits: p.benefits && p.benefits.length > 0
              ? p.benefits.map((b: any) => typeof b === "string" ? b : b.title)
              : ["Supports gut microbiome & digestion", "Clinically studied formula"],
            bundleImage: null,
          };
        }
      }
    } catch (err) {
      console.error(`Error fetching product ${cleanSlug} from API:`, err);
    }
  }

  const target = cleanSlug.toLowerCase();
  const fallback = DEFAULT_PRODUCTS.find(
    (p) => (p.slug && p.slug.toLowerCase() === target) || (p.id && p.id.toLowerCase() === target)
  ) || DEFAULT_PRODUCTS[0];

  return {
    id: fallback.slug,
    code: fallback.code,
    name: fallback.name,
    subtitle: fallback.subtitle,
    image: fallback.image,
    rating: fallback.rating,
    reviewCount: fallback.reviews,
    reviewLink: "#reviews",
    description: fallback.description,
    price: fallback.price,
    originalBundlePrice: null,
    bundlePrice: null,
    badge: fallback.badge,
    videoSrc: { mp4: fallback.videoSrc.mp4 },
    images: fallback.images,
    benefits: fallback.benefits,
    bundleImage: null,
  };
}
