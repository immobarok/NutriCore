import { ArrowRight, Mail } from "lucide-react";

export function LearnCta() {
  return (
    <section className="w-full bg-[#fafaf8] py-24 md:py-32 border-t border-[#1a3c1a]/8">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-[#1a3c1a] flex items-center justify-center">
            <Mail className="w-7 h-7 text-[#d4f291]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold text-[#1a3c1a] leading-[1.05] tracking-tight mb-6">
            Science in your inbox.
          </h2>
          <p className="text-lg text-[#1a3c1a]/55 max-w-lg mx-auto mb-10 leading-relaxed">
            Get nerdy reads on microbiome science, new research summaries, and member-exclusive content. No fluff. Unsubscribe anytime.
          </p>

          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full bg-white border border-[#1a3c1a]/10 text-[#1a3c1a] placeholder:text-[#1a3c1a]/30 text-sm focus:outline-none focus:border-[#1a3c1a]/30 focus:ring-1 focus:ring-[#1a3c1a]/10 transition-all"
            />
            <button
              type="submit"
              className="px-8 py-4 rounded-full bg-[#1a3c1a] hover:bg-[#142e14] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
            >
              Subscribe
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
          <p className="text-[11px] text-[#1a3c1a]/30">
            By subscribing, you consent to receive Seed emails. Read our Privacy Policy.
          </p>
        </div>
      </div>
    </section>
  );
}