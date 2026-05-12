import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function TopBanner() {
  return (
    <div className="w-full bg-[#d4f291] py-2.5 px-4 text-center">
      <Link
        href="/quiz"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#1a3c1a] hover:underline underline-offset-4 transition-all group"
      >
        <span>Is DS-01® Daily Synbiotic Right For You?</span>
        <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </div>
  );
} 