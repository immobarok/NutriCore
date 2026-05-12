import Image from "next/image";

const welcomeKitItems = [
  {
    name: "Refillable Glass Jar",
    detail: "Bonus gift",
    iconColor: "bg-[#1a2e1a]",
  },
  {
    name: "Glass Travel Vial",
    detail: "Bonus gift",
    iconColor: "bg-[#1a2e1a]",
  },
  {
    name: "DS-01® Daily Synbiotic",
    detail: "30-day supply • 60 capsules",
    iconColor: "bg-[#1a2e1a]",
  },
];

const refillOptions = [
  {
    name: "1 Month Delivery",
    detail: "30-day supply • 60 capsules",
    iconColor: "bg-[#1a2e1a]",
  },
  {
    name: "3 Month Delivery",
    detail: "90-day supply • 180 capsules",
    iconColor: "bg-[#1a2e1a]",
  },
  {
    name: "6 Month Delivery",
    detail: "180-day supply • 360 capsules",
    iconColor: "bg-[#1a2e1a]",
  },
];

export default function SustainableDeliverySection() {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        {/* ─── Heading ─── */}
        <h2 className="mb-12 text-3xl font-normal text-[#1a2e1a] md:text-4xl">
          Sustainably delivered, monthly.
        </h2>

        {/* ─── Cards Grid ─── */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* ═══════════════════════════════════════
              CARD 1: Welcome Kit
             ═══════════════════════════════════════ */}
          <div className="flex flex-col overflow-hidden rounded-2xl bg-[#eaeae5] sm:flex-row">
            {/* Image */}
            <div className="relative h-64 w-full sm:h-auto sm:w-[45%]">
              <Image
                src="https://i.ibb.co.com/rfpn7TLN/2-1.webp"
                alt="DS-01 Welcome Kit"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col justify-center p-6 md:p-8">
              <h3 className="mb-1 text-lg font-semibold text-[#1a2e1a]">
                DS-01<sup>®</sup> Welcome Kit
              </h3>
              <p className="mb-6 text-sm text-[#1a2e1a]/70">
                Complimentary with your first order.
              </p>

              <div className="space-y-4">
                {welcomeKitItems.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-start gap-3 border-b border-[#1a2e1a]/10 pb-3 last:border-b-0 last:pb-0"
                  >
                    {/* Small icon placeholder */}
                    <div className="mt-0.5 h-8 w-5 shrink-0 overflow-hidden rounded-sm">
                      <div className={`h-full w-full ${item.iconColor}`} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1a2e1a]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#1a2e1a]/60">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ═══════════════════════════════════════
              CARD 2: Sustainable Refills
             ═══════════════════════════════════════ */}
          <div className="flex flex-col overflow-hidden rounded-2xl bg-[#eaeae5] sm:flex-row">
            {/* Image */}
            <div className="relative h-64 w-full sm:h-auto sm:w-[45%]">
              <Image
                src="https://i.ibb.co.com/Fd3TXbk/amisha-bhatnagar-Vurksth-Rt-WQ-unsplash.jpg"
                alt="Sustainable Refill Pouch"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col justify-center p-6 md:p-8">
              <h3 className="mb-1 text-lg font-semibold text-[#1a2e1a]">
                Sustainable Refills
              </h3>
              <p className="mb-6 text-sm text-[#1a2e1a]/70">
                Recurring orders, on your schedule.
              </p>

              <div className="space-y-4">
                {refillOptions.map((option) => (
                  <div
                    key={option.name}
                    className="flex items-start gap-3 border-b border-[#1a2e1a]/10 pb-3 last:border-b-0 last:pb-0"
                  >
                    {/* Small icon placeholder */}
                    <div className="mt-0.5 h-8 w-5 shrink-0 overflow-hidden rounded-sm">
                      <div className={`h-full w-full ${option.iconColor}`} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1a2e1a]">
                        {option.name}
                      </p>
                      <p className="text-xs text-[#1a2e1a]/60">
                        {option.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
