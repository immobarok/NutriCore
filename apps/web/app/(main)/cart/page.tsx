"use client";

import { useMemo } from "react";
import { CartItems } from "./components/cart-items";
import { CartSummary } from "./components/cart-summary";
import { CartUpsell } from "./components/cart-upsell";
import { EmptyCart } from "./components/empty-cart";
import { useCartStore } from "@/store/cart-store";

export function CartPage() {
  const items = useCartStore((state) => state.items);
  const shipping = useCartStore((state) => state.shipping);
  const discount = useCartStore((state) => state.discount);
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );
  const hasItems = items.length > 0;

  return (
    <section className="w-full min-h-screen bg-[#fafaf8] pt-24 md:pt-32 pb-20">
      <div className="container mx-auto px-6 sm:px-8 lg:px-4">
        <div className="mx-auto mb-12 md:mb-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1a3c1a]/40 mb-3 block">
                Checkout
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-[#1a3c1a] leading-[1.05] tracking-tight">
                Your cart.
              </h1>
            </div>
            <span className="hidden md:block text-sm text-[#1a3c1a]/40 font-mono">
              {String(items.length).padStart(2, "0")} items
            </span>
          </div>
        </div>

        {hasItems ? (
          <div className="container mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-7 space-y-10">
              <CartItems items={items} />
              <CartUpsell />
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <CartSummary
                  subtotal={subtotal}
                  shipping={shipping}
                  discount={discount}
                />
              </div>
            </div>
          </div>
        ) : (
          <EmptyCart />
        )}
      </div>
    </section>
  );
}

export default CartPage;
