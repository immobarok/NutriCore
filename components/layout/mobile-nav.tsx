"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetPortal,
  SheetOverlay,
} from "../animate-ui/primitives/radix/sheet";
import { Button } from "../ui/button";
import { AuthButtons } from "./auth-buttons";
import { Logo } from "../shared/logo";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/science", label: "Science" },
  { href: "/learn", label: "Learn" },
  { href: "/contact", label: "Contact" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  // Close sheet when resizing to desktop
  useEffect(() => {
    if (!open) return;
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [open]);

  return (
    <>
      {!open && (
        <Button
          variant="ghost"
          size="icon"
          className="text-[#1a3c1a]"
          onClick={() => setOpen(true)}
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Open menu</span>
        </Button>
      )}

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetPortal>
          <SheetOverlay className="bg-black/20 backdrop-blur-sm md:hidden" />
          <SheetContent
            side="right"
            className="md:hidden w-[85%] sm:w-[380px] bg-[#fafaf8] border-l-[#1a3c1a]/10 p-0"
          >
        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>

        <div className="flex flex-col h-full px-6">
          {/* Header with close button */}
          <div className="flex items-center justify-between py-4 border-b border-[#1a3c1a]/10">
            <Logo />
            {/* Manual close - most reliable */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen(false)}
              className="text-[#1a3c1a]"
            >
              <X className="h-5 w-5" />
              <span className="sr-only">Close menu</span>
            </Button>
          </div>

          {/* Nav links - close sheet on click */}
          <nav className="flex flex-col gap-1 mt-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-lg font-medium text-[#1a3c1a]/80 hover:text-[#1a3c1a] hover:bg-[#1a3c1a]/5 px-4 py-3 rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Footer auth buttons */}
          <div className="mt-auto pb-8 pt-6">
            <AuthButtons variant="mobile" />
          </div>
        </div>
          </SheetContent>
        </SheetPortal>
      </Sheet>
    </>
  );
}
