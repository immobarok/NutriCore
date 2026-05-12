export interface ProductVideoSrc {
  mp4: string;
  ts?: string;
}

export interface ProductBadge {
  text: string;
  variant: "bestseller" | "new";
}

export interface Product {
  slug: string;
  code: string;
  name: string;
  badge?: ProductBadge;
  videoSrc: ProductVideoSrc;
  poster?: string;
  price: string;
  buttonVariant: "dark" | "light";
}