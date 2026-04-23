import Image from "next/image";
import Link from "next/link";
import { BundleGallery } from "./bundle-gallery";
import {
  RippleButton,
  RippleButtonRipples,
} from "@/components/animate-ui/primitives/buttons/ripple";

export function BundleSection() {
  return (
    <section className="bg-primary">

      <section className="w-full bg-[#fafaf8] py-20 md:py-28 overflow-hidden rounded-t-[40px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div className="max-w-lg">
            <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#d4f291] text-[#1a3c1a] text-xs font-bold tracking-wider mb-6">
              Bundle + Save 25%
            </span>

            <h2 className="text-4xl md:text-5xl font-semibold text-[#1a3c1a] leading-[1.1] tracking-tight">
              Daily essentials for nutrition and digestive health.
            </h2>

            <p className="mt-6 text-base text-[#1a3c1a]/70 leading-relaxed">
              Our clinically-studied daily synbiotic paired with our daily multivitamin reduces bloating, promotes healthy regularity and helps cover nutrient gaps.
            </p>

            <div className="mt-8">
              <RippleButton asChild>
                <Link
                  href="/shop/daily-essentials-duo"
                  className="bg-primary text-white px-8 py-2.5 rounded-full inline-block relative overflow-hidden"
                >
                  Shop Daily Essentials Duo
                  <RippleButtonRipples color="rgba(255, 255, 255, 0.3)" />
                </Link>
              </RippleButton>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            {/* Main Product Image */}
            <div className="relative  overflow-hidden">
              <Image
                src="https://i.ibb.co.com/ycK8pmNG/Frame-1739333908-2.webp"
                alt="DS-01 Daily Synbiotic and DM-02 Daily Multivitamin bundle"
                width={600}
                height={400}
                className="w-full h-auto object-contain"
                priority
                unoptimized
              />
            </div>
            <BundleGallery />
          </div>
        </div>
      </div>
    </section>
    </section>
  );
}