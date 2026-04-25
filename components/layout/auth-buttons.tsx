"use client";
import { cn } from "@/lib/utils";
import { HiShoppingBag } from "react-icons/hi2";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  RippleButton,
} from "../animate-ui/primitives/buttons/ripple";

interface AuthButtonsProps {
  variant?: "header" | "hero" | "mobile";
  isWhite?: boolean;
}

export function AuthButtons({ variant = "header", isWhite }: AuthButtonsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSignIn = () => {
    startTransition(() => {
      router.push("/sign-in");
    });
  };

  const handleGetStarted = () => {
    startTransition(() => {
      router.push("/cart");
    });
  };

  // Mobile variant
  if (variant === "mobile") {
    return (
      <div className="mt-auto pb-8 space-y-3">
        <Button
          variant="ghost"
          className="w-full justify-center text-[#1a3c1a] hover:bg-[#1a3c1a]/5"
          onClick={handleSignIn}
          disabled={isPending}
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            "Sign In"
          )}
        </Button>
        <RippleButton
          onClick={handleGetStarted}
          className="w-full justify-center bg-[#1a3c1a] hover:bg-[#1a3c1a]/90 text-white rounded-full relative overflow-hidden"
          rippleColor="rgba(255, 255, 255, 0.3)"
        >
          Get Started
        </RippleButton>
      </div>
    );
  }

  // Hero variant
  if (variant === "hero") {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <RippleButton
          onClick={handleGetStarted}
          className="bg-[#1a3c1a] hover:bg-[#1a3c1a]/90 text-white rounded-full px-6 py-5 text-sm font-semibold shadow-lg shadow-[#1a3c1a]/20 hover:shadow-xl hover:shadow-[#1a3c1a]/30 transition-all relative overflow-hidden"
          rippleColor="rgba(255, 255, 255, 0.3)"
        >
          Shop DS-01®
          <ArrowRight className="ml-2 h-4 w-4" />
        </RippleButton>

        <Link
          href="/quiz"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1a3c1a] border-b-2 border-[#1a3c1a]/30 hover:border-[#1a3c1a] pb-0.5 transition-colors"
        >
          Take The Quiz
          <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    );
  }

  // Default header variant — no loading shown
  return (
    <div className="flex items-center gap-4">
      <Link
        href="/sign-in"
        onClick={(e) => {
          e.preventDefault();
          handleSignIn();
        }}
        className={cn(
          "hidden md:inline-flex items-center text-[20px] font-medium transition-colors",
          isWhite ? "text-white/80 hover:text-white" : "text-[#1a3c1a]/80 hover:text-[#1a3c1a]"
        )}
      >
        Sign In
      </Link>

      <RippleButton
        onClick={handleGetStarted}
        className="hidden md:inline-flex bg-[#1a3c1a] hover:bg-[#1a3c1a]/90 text-white rounded-full px-6 py-1.5 text-[18px] cursor-pointer relative overflow-hidden"
        rippleColor="rgba(255, 255, 255, 0.3)"
      >
        <div className="flex items-center gap-2">
          <HiShoppingBag className="h-4 w-4" /> Cart
        </div>
      </RippleButton>
    </div>
  );
}