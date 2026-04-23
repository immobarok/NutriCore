import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-1.5 group">
      <span className="text-xl font-semibold tracking-tight text-[#1a3c1a]">
        Seed
      </span>
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1a3c1a] opacity-20 group-hover:opacity-40 transition-opacity" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#1a3c1a]" />
      </span>
    </Link>
  );
}