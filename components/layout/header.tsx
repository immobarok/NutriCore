"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Nav } from "./nav";
import { MobileNav } from "./mobile-nav";
import { AuthButtons } from "./auth-buttons";
import { Logo } from "../shared/logo";
import { cn } from "@/lib/utils"; // or use clsx + tailwind-merge

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const isLearn = pathname?.startsWith("/learn") || pathname?.startsWith("/science") || pathname?.startsWith("/contact");
  const isWhite = isLearn && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check initial position

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 z-50 w-full transition-all duration-500 ease-out",
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-white/20 py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto">
        <div
          className={cn(
            "flex items-center justify-between px-4 transition-all duration-500",
            scrolled ? "h-14" : "h-16"
          )}
        >
          <div className="flex items-center gap-10">
            <Logo isWhite={isWhite} />
            <Nav isWhite={isWhite} />
          </div>
          <div className="flex items-center gap-2">
            <AuthButtons variant="header" isWhite={isWhite} />
            <div className="md:hidden">
              <MobileNav />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}