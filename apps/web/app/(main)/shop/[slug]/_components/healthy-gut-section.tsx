import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Flower2, Pill, Sprout, FlaskConical, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Flower2,
    title: "Diverse Probiotic Strains",
    description:
      "24 strains support microbial diversity, the foundation of a healthy gut.",
  },
  {
    icon: Pill,
    title: "Engineered to Survive",
    description:
      "ViaCap® delivery system safeguards probiotics all the way to the colon.",
  },
  {
    icon: Sprout,
    title: "Feeds Good Gut Microbes",
    description: "Non-fiber prebiotic feeds beneficial gut microbes.",
  },
  {
    icon: FlaskConical,
    title: "Clinically Tested Formulation",
    description:
      "Clinically tested in full formulation, randomized, placebo-controlled clinical trials.",
  },
];

export default function HealthyGutSection() {
  return (
    <section className="w-full bg-[#f4f4ef] py-8 px-4 my-20 rounded-3xl">
      <div className="mx-auto container space-y-6">
        <div className="relative overflow-hidden rounded-3xl">
          <div className="relative h-130 w-full">
            <Image
              src="https://i.ibb.co.com/wZXJP0VQ/pavel-boltov-Y-6cgkx-BLn-Q-unsplash.jpg"
              alt="Woman looking up at nature"
              fill
              className="object-cover"
              unoptimized
            />
            <div className="absolute bg-linear-gradient-to-b from-black/10 to-black/50 inset-0" />

            {/* Heading */}
            <div className="absolute top-10 left-8 md:left-12 lg:top-14">
              <h2 className="max-w-lg text-3xl font-medium leading-tight text-white drop-shadow-sm md:text-4xl lg:text-[2.5rem]">
                Feel the difference of a truly healthy gut.
              </h2>
            </div>

            {/* Frosted Glass Feature Card */}
            <Card className="absolute bottom-6 left-4 right-4 border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl md:left-8 md:right-8">
              <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 md:p-8 lg:grid-cols-4">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className="flex flex-col items-start space-y-3"
                  >
                    <feature.icon className="h-8 w-8 stroke-[1.5] text-white/90" />
                    <div>
                      <h3 className="mb-1 text-sm font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-white/80">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* ─── Bottom Section ─── */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Left – Product Image */}
          <div className="flex flex-col overflow-hidden rounded-3xl md:col-span-4">
            {/* Top Green Texture */}
            <div className="relative h-28 md:h-32">
              <Image
                src="https://kimi-web-img.moonshot.cn/img/img.freepik.com/b844044a263caeaf5c9522e26f121333de7cad0a.jpg"
                alt="Green texture"
                fill
                className="object-cover"
              />
            </div>

            {/* Black Center with Bottle */}
            <div className="flex flex-1 items-center justify-center bg-black px-6 py-10">
              <Image
                src="https://kimi-web-img.moonshot.cn/img/res.cloudinary.com/f2ac64b1a2a0484807722fe8c82c2ceb9f44f297.png"
                alt="DS-01 Daily Synbiotic bottle"
                width={220}
                height={300}
                className="object-contain drop-shadow-2xl"
              />
            </div>

            {/* Bottom Green Texture */}
            <div className="relative h-28 md:h-32">
              <Image
                src="https://kimi-web-img.moonshot.cn/img/img.freepik.com/b844044a263caeaf5c9522e26f121333de7cad0a.jpg"
                alt="Green texture"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right – Content */}
          <div className="flex flex-col justify-center rounded-3xl bg-[#1a3a1a] p-8 text-white md:col-span-8 md:p-12 lg:p-14">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
              {/* Text */}
              <div className="space-y-6">
                <h3 className="text-2xl font-medium leading-snug md:text-3xl">
                  Unlike many probiotics, DS-01<sup>®</sup> makes it to the gut
                  alive.
                </h3>
                <p className="max-w-sm text-sm leading-relaxed text-white/80">
                  Seed&apos;s ViaCap<sup>®</sup> technology is engineered for
                  targeted delivery along the GI tract.
                </p>
                <button className="group inline-flex items-center gap-2 border-b border-white/40 pb-1 text-sm font-medium transition-colors hover:border-white">
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              {/* Capsule Diagram */}
              <div className="flex items-center justify-center">
                <svg
                  viewBox="0 0 320 340"
                  className="h-auto w-full max-w-[300px]"
                >
                  {/* ── Outer Capsule (Prebiotic) ── */}
                  <rect
                    x="120"
                    y="40"
                    width="80"
                    height="60"
                    rx="40"
                    fill="#2d7a2d"
                  />
                  <rect
                    x="120"
                    y="240"
                    width="80"
                    height="60"
                    rx="40"
                    fill="#2d7a2d"
                  />
                  <rect x="120" y="80" width="80" height="160" fill="#2d7a2d" />

                  {/* ── Inner Capsule (Probiotic) ── */}
                  <rect
                    x="135"
                    y="110"
                    width="50"
                    height="35"
                    rx="25"
                    fill="#e8e8e8"
                  />
                  <rect
                    x="135"
                    y="195"
                    width="50"
                    height="35"
                    rx="25"
                    fill="#e8e8e8"
                  />
                  <rect x="135" y="135" width="50" height="70" fill="#e8e8e8" />

                  {/* ── Powder Particles ── */}
                  <circle
                    cx="125"
                    cy="170"
                    r="3"
                    fill="#c4a35a"
                    opacity="0.6"
                  />
                  <circle
                    cx="195"
                    cy="160"
                    r="4"
                    fill="#c4a35a"
                    opacity="0.5"
                  />
                  <circle
                    cx="190"
                    cy="180"
                    r="2"
                    fill="#c4a35a"
                    opacity="0.7"
                  />
                  <circle
                    cx="130"
                    cy="155"
                    r="2.5"
                    fill="#c4a35a"
                    opacity="0.5"
                  />
                  <circle
                    cx="185"
                    cy="175"
                    r="3"
                    fill="#c4a35a"
                    opacity="0.4"
                  />
                  <circle
                    cx="135"
                    cy="185"
                    r="2"
                    fill="#c4a35a"
                    opacity="0.6"
                  />

                  {/* ── Label Lines ── */}
                  {/* Inner Capsule label (right side) */}
                  <line
                    x1="190"
                    y1="127"
                    x2="260"
                    y2="110"
                    stroke="white"
                    strokeWidth="1"
                  />
                  <line
                    x1="260"
                    y1="110"
                    x2="280"
                    y2="110"
                    stroke="white"
                    strokeWidth="1"
                  />
                  <circle cx="280" cy="110" r="2" fill="white" />

                  {/* Outer Capsule label (left side) */}
                  <line
                    x1="160"
                    y1="220"
                    x2="160"
                    y2="260"
                    stroke="white"
                    strokeWidth="1"
                  />
                  <line
                    x1="160"
                    y1="260"
                    x2="60"
                    y2="260"
                    stroke="white"
                    strokeWidth="1"
                  />
                  <circle cx="60" cy="260" r="2" fill="white" />

                  {/* ── Labels ── */}
                  <text
                    x="285"
                    y="105"
                    fill="white"
                    fontSize="10"
                    fontWeight="600"
                  >
                    Probiotic Inner Capsule
                  </text>
                  <text x="285" y="118" fill="white" fontSize="8" opacity="0.8">
                    Delivers live bacteria to the
                  </text>
                  <text x="285" y="129" fill="white" fontSize="8" opacity="0.8">
                    colon where it&apos;s needed
                  </text>
                  <text x="285" y="140" fill="white" fontSize="8" opacity="0.8">
                    most.
                  </text>

                  <text
                    x="55"
                    y="255"
                    fill="white"
                    fontSize="10"
                    fontWeight="600"
                    textAnchor="end"
                  >
                    Prebiotic Outer Capsule
                  </text>
                  <text
                    x="55"
                    y="268"
                    fill="white"
                    fontSize="8"
                    opacity="0.8"
                    textAnchor="end"
                  >
                    Antioxidant-rich prebiotic
                  </text>
                  <text
                    x="55"
                    y="279"
                    fill="white"
                    fontSize="8"
                    opacity="0.8"
                    textAnchor="end"
                  >
                    releases in the upper GI
                  </text>
                  <text
                    x="55"
                    y="290"
                    fill="white"
                    fontSize="8"
                    opacity="0.8"
                    textAnchor="end"
                  >
                    tract.
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
