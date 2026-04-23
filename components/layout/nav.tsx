import Link from "next/link";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/science", label: "Science" },
  { href: "/learn", label: "Learn" },
];

export function Nav() {
  return (
    <nav className="hidden md:flex items-center gap-10 z-10">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-sm font-medium text-[#1a3c1a]/80 hover:text-[#1a3c1a] transition-colors relative group"
        >
          {link.label}
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full" />
        </Link>
      ))}
    </nav>
  );
}