// components/shared/logo.tsx
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ isWhite }: { isWhite?: boolean }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2 text-xl font-bold transition-colors duration-500",
        isWhite ? "text-white" : "text-primary"
      )}
    >
      <span className="h-3 w-3 rounded-full bg-current" />
      Seed<sup className="text-[10px]">®</sup>
    </Link>
  );
}