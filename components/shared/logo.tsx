import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ isWhite }: { isWhite?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-1.5 group">
      <h1 className={cn("text-3xl font-semibold tracking-tight transition-colors", isWhite ? "text-white" : "text-[#1a3c1a]")}>
        NutriCore
      </h1>
      <span className="relative flex h-2.5 w-2.5">
        <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-20 group-hover:opacity-40 transition-opacity", isWhite ? "bg-white" : "bg-[#1a3c1a]")} />
        <span className={cn("relative inline-flex rounded-full h-2.5 w-2.5 transition-colors", isWhite ? "bg-white" : "bg-[#1a3c1a]")} />
      </span>
    </Link>
  );
}