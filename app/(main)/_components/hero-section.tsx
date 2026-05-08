import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  RippleButton,
  RippleButtonRipples,
} from "@/components/animate-ui/primitives/buttons/ripple";
import { ScienceBackedCard } from "./ScienceBackedSection";

export function HeroSection() {
  return (
    <section className="w-full relative overflow-hidden">
      <div className="container mx-auto px-4 min-h-screen relative z-10 flex items-center">
        {/* Left Content — vertically centered */}
        <div className="w-full max-w-4xl px-4 lg:pr-80 py-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-primary mb-6">
            <Link
              href="/quiz"
              className="px-1.5 py-0.5 rounded-full border border-primary text-[16px] font-medium cursor-pointer hover:bg-primary/10 transition-colors"
            >
              DS-01®
            </Link>
            <span className="font-md text-2xl">Daily Synbiotic</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-primary leading-[1.1] tracking-tight">
            A healthy gut can change your life.
          </h1>

          <p className="mt-6 text-lg md:text-xl text-primary leading-relaxed max-w-md font-medium">
            Our capsule-in-capsule technology delivers the right probiotic
            strains to the right places to ease bloating, gas, and
            irregularity.*
          </p>

          {/* <div className="mt-8 flex flex-wrap items-center gap-4 z-50">
            <RippleButton asChild>
              <Link
                href="/quiz"
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-12 py-4 text-sm font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all cursor-pointer relative overflow-hidden"
              >
                Shop DS-01®
                <RippleButtonRipples color="rgba(255, 255, 255, 0.3)" />
              </Link>
            </RippleButton>
            <Link
              href="/quiz"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1a3c1a] border-b-2 border-[#1a3c1a]/30 hover:border-[#1a3c1a] pb-0.5 transition-colors cursor-pointer"
            >
              Take The Quiz
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div> */}
        </div>

        {/* Bottom Right Card — absolute positioned (unchanged) */}
        <div className="hidden lg:block absolute bottom-10 right-0 xl:right-4 z-10">
          <ScienceBackedCard />
        </div>
      </div>
    </section>
  );
}