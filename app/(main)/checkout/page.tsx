import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CreditCard,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { cartData } from "../cart/cart-data";

const inputClass =
  "w-full rounded-2xl border border-[#1a3c1a]/10 bg-white px-4 py-3 text-sm text-[#1a3c1a] outline-none transition-colors placeholder:text-[#1a3c1a]/30 focus:border-[#1a3c1a]/30";

const labelClass =
  "text-xs font-semibold uppercase tracking-[0.18em] text-[#1a3c1a]/45";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="space-y-2">
      <span className={labelClass}>{label}</span>
      {children}
    </label>
  );
}

function SummaryRow({
  label,
  value,
  muted,
}: {
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className={muted ? "text-[#1a3c1a]/45" : "text-[#1a3c1a]/65"}>
        {label}
      </span>
      <span className="font-medium text-[#1a3c1a]">{value}</span>
    </div>
  );
}

export default function CheckoutPage() {
  const total = cartData.subtotal + cartData.shipping - cartData.discount;

  return (
    <section className="min-h-screen bg-[#fafaf8] pt-24 pb-20 md:pt-32">
      <div className="container mx-auto px-6 sm:px-8 lg:px-4">
        <Link
          href="/cart"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#1a3c1a]/55 transition-colors hover:text-[#1a3c1a]"
        >
          <ArrowLeft className="size-4" />
          Back to cart
        </Link>

        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.25em] text-[#1a3c1a]/40">
              Secure checkout
            </span>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-[#1a3c1a] md:text-5xl lg:text-6xl">
              Finish your monthly routine.
            </h1>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#1a3c1a]/10 bg-white px-4 py-2 text-xs font-medium text-[#1a3c1a]/55">
            <LockKeyhole className="size-3.5 text-[#1a3c1a]/40" />
            SSL encrypted
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <form id="checkout-form" className="lg:col-span-7">
            <div className="space-y-8">
              <section className="rounded-3xl border border-[#1a3c1a]/5 bg-white p-6 shadow-sm md:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-2xl bg-[#d4f291]/35 text-[#1a3c1a]">
                    <ShieldCheck className="size-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-[#1a3c1a]">
                      Contact
                    </h2>
                    <p className="text-sm text-[#1a3c1a]/45">
                      Order updates and subscription reminders will arrive here.
                    </p>
                  </div>
                </div>
                <Field label="Email address">
                  <input
                    className={inputClass}
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </Field>
              </section>

              <section className="rounded-3xl border border-[#1a3c1a]/5 bg-white p-6 shadow-sm md:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-2xl bg-[#d4f291]/35 text-[#1a3c1a]">
                    <MapPin className="size-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-[#1a3c1a]">
                      Delivery
                    </h2>
                    <p className="text-sm text-[#1a3c1a]/45">
                      Free US shipping for every monthly delivery.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="First name">
                    <input className={inputClass} type="text" required />
                  </Field>
                  <Field label="Last name">
                    <input className={inputClass} type="text" required />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Address">
                      <input
                        className={inputClass}
                        type="text"
                        placeholder="Street address"
                        required
                      />
                    </Field>
                  </div>
                  <Field label="City">
                    <input className={inputClass} type="text" required />
                  </Field>
                  <Field label="State">
                    <input className={inputClass} type="text" required />
                  </Field>
                  <Field label="ZIP code">
                    <input className={inputClass} type="text" required />
                  </Field>
                  <Field label="Phone">
                    <input className={inputClass} type="tel" placeholder="Optional" />
                  </Field>
                </div>
              </section>

              <section className="rounded-3xl border border-[#1a3c1a]/5 bg-white p-6 shadow-sm md:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-2xl bg-[#d4f291]/35 text-[#1a3c1a]">
                    <CreditCard className="size-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-[#1a3c1a]">
                      Payment
                    </h2>
                    <p className="text-sm text-[#1a3c1a]/45">
                      Your card is charged after you review the subscription.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Field label="Card number">
                      <input
                        className={inputClass}
                        type="text"
                        inputMode="numeric"
                        placeholder="1234 1234 1234 1234"
                        required
                      />
                    </Field>
                  </div>
                  <Field label="Expiration">
                    <input
                      className={inputClass}
                      type="text"
                      placeholder="MM / YY"
                      required
                    />
                  </Field>
                  <Field label="CVC">
                    <input
                      className={inputClass}
                      type="text"
                      inputMode="numeric"
                      placeholder="CVC"
                      required
                    />
                  </Field>
                </div>
              </section>
            </div>
          </form>

          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl border border-[#1a3c1a]/5 bg-white p-6 shadow-sm md:p-8">
              <div className="mb-8 flex items-center justify-between gap-4">
                <h2 className="text-xl font-semibold text-[#1a3c1a]">
                  Order summary
                </h2>
                <span className="font-mono text-xs text-[#1a3c1a]/35">
                  {String(cartData.items.length).padStart(2, "0")} items
                </span>
              </div>

              <div className="space-y-5">
                {cartData.items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-[#1a3c1a]">
                      <span className="text-[10px] font-bold tracking-wider text-[#d4f291]">
                        {item.code}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-semibold leading-snug text-[#1a3c1a]">
                            {item.name}
                          </h3>
                          <p className="mt-1 text-xs text-[#1a3c1a]/45">
                            {item.delivery}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-[#1a3c1a]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-[#1a3c1a]/35">
                        Qty {item.quantity} / {item.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="my-8 h-px bg-[#1a3c1a]/5" />

              <div className="space-y-4">
                <SummaryRow
                  label="Subtotal"
                  value={`$${cartData.subtotal.toFixed(2)}`}
                />
                <SummaryRow
                  label="Shipping"
                  value={
                    cartData.shipping === 0
                      ? "Free"
                      : `$${cartData.shipping.toFixed(2)}`
                  }
                  muted
                />
                {cartData.discount > 0 ? (
                  <SummaryRow
                    label="Discount"
                    value={`-$${cartData.discount.toFixed(2)}`}
                  />
                ) : null}
                <div className="h-px bg-[#1a3c1a]/5" />
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#1a3c1a]">Total</span>
                  <span className="text-2xl font-semibold tracking-tight text-[#1a3c1a]">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                form="checkout-form"
                className="mt-8 flex w-full items-center justify-center rounded-full bg-[#1a3c1a] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#142e14]"
              >
                Place order
              </button>

              <div className="mt-6 space-y-3 border-t border-[#1a3c1a]/5 pt-6">
                <div className="flex items-center gap-3 text-xs text-[#1a3c1a]/45">
                  <Truck className="size-4 text-[#1a3c1a]/35" />
                  <span>Free shipping on all US orders</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-[#1a3c1a]/45">
                  <ShieldCheck className="size-4 text-[#1a3c1a]/35" />
                  <span>
                    30-day risk-free guarantee. Pause or cancel anytime.
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
