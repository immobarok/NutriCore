export interface CartProduct {
    id: string;
    title: string;
    price: number | string;
    slug?: string;
    shortDescription?: string | null;
    thumbnailImage?: string | null;
}

export interface CartItem {
    id: string;
    quantity: number;
    product: CartProduct;
}

export interface Cart {
    id: string;
    items: CartItem[];
}

export interface AddToCartRequest {
    productId: string;
    quantity?: number;
}
