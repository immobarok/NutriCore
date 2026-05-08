"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { Nav } from "./nav";
import { MobileNav } from "./mobile-nav";
import { AuthButtons } from "./auth-buttons";
import { Logo } from "../shared/logo";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const pathname = usePathname();

  const isHome = pathname === "/";
  
  // Science, Learn, Contact page e initially white
  const isDarkPage =
    pathname?.startsWith("/science") ||
    pathname?.startsWith("/learn") ||
    pathname?.startsWith("/contact");

  // Initially white for dark pages, scroll korle shob page e white
  const isWhite = scrolled || isDarkPage;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 z-50 w-full transition-all duration-500 ease-out",
        scrolled
          ? "bg-[#1a3c1a]/90 backdrop-blur-xl shadow-lg shadow-black/10"
          : isDarkPage
            ? "bg-transparent"
            : "bg-transparent"
      )}
    >
      {/* Announcement Bar — only home page */}
      {isHome && showAnnouncement && (
        <div className="relative w-full bg-[#1a3c1a] text-white text-center py-2 px-12 text-sm font-medium">
          <span>🌿 Free shipping on orders over $50 — Limited time offer!</span>
          <button
            onClick={() => setShowAnnouncement(false)}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:opacity-70 transition-opacity"
            aria-label="Close announcement"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Nav */}
      <div
        className={cn(
          "container mx-auto transition-all duration-500",
          scrolled ? "py-2" : "py-4"
        )}
      >
        <div className="flex items-center justify-between px-4 h-14">
          {/* Logo */}
          <Logo isWhite={isWhite} />

          {/* Center Glass Nav */}
          <div className="absolute left-1/2 -translate-x-1/2 hidden md:block">
            <Nav isWhite={isWhite} />
          </div>

          {/* Right Actions */}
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