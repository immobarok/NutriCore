"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/science", label: "Science" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/reviews", label: "Reviews" },
];

export function Nav({ isWhite }: { isWhite?: boolean }) {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        "flex items-center gap-1 rounded-full px-2 py-1.5 backdrop-blur-md border transition-all duration-500",
        isWhite
          ? "bg-white/10 border-white/10"
          : "bg-black/5 border-black/5"
      )}
    >
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "relative px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300",
              isWhite
                ? isActive
                  ? "bg-white/20 text-white shadow-sm"
                  : "text-white/70 hover:text-white hover:bg-white/10"
                : isActive
                  ? "bg-primary/10 text-primary shadow-sm"
                  : "text-primary/80 hover:text-primary hover:bg-primary/5"
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}