import { CartItems } from "./components/cart-items";
import { CartSummary } from "./components/cart-summary";
import { CartUpsell } from "./components/cart-upsell";
import { EmptyCart } from "./components/empty-cart";



const cartData = {
  items: [
    {
      id: "ds-01",
      code: "DS-01®",
      name: "Daily Synbiotic",
      subtitle: "30-day supply delivered monthly",
      price: 49.99,
      quantity: 1,
      delivery: "Monthly subscription",
    },
    {
      id: "dm-02",
      code: "DM-02™",
      name: "Daily Multivitamin",
      subtitle: "18 essential nutrients",
      price: 39.99,
      quantity: 1,
      delivery: "Monthly subscription",
    },
  ],
  subtotal: 89.98,
  shipping: 0,
  discount: 0,
};

export function CartPage() {
  const hasItems = cartData.items.length > 0;

  return (
    <section className="w-full min-h-screen bg-[#fafaf8] pt-24 md:pt-32 pb-20">
      <div className="container mx-auto px-6 sm:px-8 lg:px-4">
        {/* Header */}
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
              {String(cartData.items.length).padStart(2, "0")} items
            </span>
          </div>
        </div>

        {hasItems ? (
          <div className="container mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Left: Items */}
            <div className="lg:col-span-7 space-y-10">
              <CartItems items={cartData.items} />
              <CartUpsell />
            </div>

            {/* Right: Summary */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <CartSummary
                  subtotal={cartData.subtotal}
                  shipping={cartData.shipping}
                  discount={cartData.discount}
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