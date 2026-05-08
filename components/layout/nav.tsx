import Link from "next/link";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/science", label: "Science" },
  { href: "/learn", label: "Learn" },
  { href: "/contact", label: "Contact" },
];

export function Nav({ isWhite }: { isWhite?: boolean }) {
  return (
    <nav className="hidden md:flex items-center gap-10 z-10">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "text-[20px] font-medium transition-colors relative group",
            isWhite ? "text-white/80 hover:text-white" : "text-primary/80 hover:text-primary"
          )}
        >
          {link.label}
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full" />
        </Link>
      ))}
    </nav>
  );
}