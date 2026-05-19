import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { cartService } from "@/services/cart";
import type { Cart, CartItem as ApiCartItem } from "@/services/cart";

export interface CartItem {
    id: string;
    code: string;
    name: string;
    subtitle: string;
    price: number;
    quantity: number;
    delivery: string;
    image: string;
}

export interface AddCartItemInput {
    id: string;
    code: string;
    name: string;
    subtitle: string;
    price: number;
    quantity?: number;
    delivery?: string;
    image: string;
}

interface CartState {
    items: CartItem[];
    shipping: number;
    discount: number;
    addItem: (item: AddCartItemInput) => Promise<void>;
    updateQuantity: (id: string, quantity: number) => void;
    removeItem: (id: string) => void;
    clearCart: () => void;
    setFromApi: (cart: Cart) => void;
}

const DEFAULT_DELIVERY = "Monthly subscription";

function parsePrice(value: number | string): number {
    if (typeof value === "number") return value;
    const parsed = parseFloat(value.replace(/[^0-9.]/g, ""));
    return Number.isFinite(parsed) ? parsed : 0;
}

function mapApiItem(item: ApiCartItem): CartItem {
    return {
        id: item.product.id,
        code: item.product.slug ?? item.product.id,
        name: item.product.title,
        subtitle: item.product.shortDescription ?? "",
        price: parsePrice(item.product.price),
        quantity: item.quantity,
        delivery: DEFAULT_DELIVERY,
        image: item.product.thumbnailImage ?? "",
    };
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            shipping: 0,
            discount: 0,
            addItem: async (item) => {
                const quantity = Math.max(1, item.quantity ?? 1);
                const nextItems = (() => {
                    const existing = get().items.find((entry) => entry.id === item.id);
                    if (!existing) {
                        return [
                            ...get().items,
                            {
                                id: item.id,
                                code: item.code,
                                name: item.name,
                                subtitle: item.subtitle,
                                price: item.price,
                                quantity,
                                delivery: item.delivery ?? DEFAULT_DELIVERY,
                                image: item.image,
                            },
                        ];
                    }

                    return get().items.map((entry) =>
                        entry.id === item.id
                            ? {
                                  ...entry,
                                  quantity: entry.quantity + quantity,
                                  image: item.image,
                              }
                            : entry
                    );
                })();

                set({ items: nextItems });

                try {
                    const response = await cartService.addItem({
                        productId: item.id,
                        quantity,
                    });
                    if (response?.data?.items) {
                        get().setFromApi(response.data);
                    }
                } catch {
                    // Keep local cart state if backend sync fails.
                }
            },
            updateQuantity: (id, quantity) => {
                const nextQuantity = Math.max(1, Math.min(10, quantity));
                set({
                    items: get().items.map((entry) =>
                        entry.id === id ? { ...entry, quantity: nextQuantity } : entry
                    ),
                });
            },
            removeItem: (id) => {
                set({ items: get().items.filter((entry) => entry.id !== id) });
            },
            clearCart: () => {
                set({ items: [] });
            },
            setFromApi: (cart) => {
                set({ items: cart.items.map(mapApiItem) });
            },
        }),
        {
            name: "cart-storage",
            storage: createJSONStorage(() => localStorage),
        }
    )
);
