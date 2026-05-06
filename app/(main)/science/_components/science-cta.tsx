import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ScienceCta() {
  return (
    <section className="w-full bg-linear-to-b from-[#f0efe9] to-gray-100  py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-black leading-[1.05] tracking-tight mb-6">
          Ready to start with<br />
          <span className="text-[#d4f291]">science on your side?</span>
        </h2>
        <p className="text-lg text-gray-800/60 max-w-md mx-auto mb-10">
          Join 500,000+ members who've made the switch to clinically validated probiotics.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-[#d4f291] hover:bg-[#c5e882] text-[#1a3c1a] text-sm font-semibold rounded-full px-8 py-4 transition-colors"
          >
            Shop DS-01®
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:text-[#d4f291] transition-colors"
          >
            Take the Quiz
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}