"use client";

import { cn } from "@/lib/utils";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, ArrowRight, Lock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RippleButton } from "../animate-ui/primitives/buttons/ripple";
import { HiMiniShoppingBag } from "react-icons/hi2";

interface AuthButtonsProps {
  variant?: "header" | "hero" | "mobile";
  isWhite?: boolean;
}

export function AuthButtons({ variant = "header", isWhite }: AuthButtonsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSignIn = () => {
    startTransition(() => router.push("/signin"));
  };

  const handleGetStarted = () => {
    startTransition(() => router.push("/cart"));
  };

  if (variant === "mobile") {
    return (
      <div className="mt-auto pb-8 space-y-3">
        <Button
          variant="ghost"
          className="w-full justify-center text-[#1a3c1a] hover:bg-[#1a3c1a]/5"
          onClick={handleSignIn}
          disabled={isPending}
        >
          {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign In"}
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

  // Header variant — Glassmorphic cart + user
  return (
    <div className="hidden md:flex items-center gap-3">
      {/* Cart Pill */}
      <button
        onClick={handleGetStarted}
        className={cn(
          "flex items-center gap-2.5 rounded-full backdrop-blur-md border px-4 py-2 transition-all duration-500 group",
          isWhite
            ? "bg-white/10 border-white/20 hover:bg-white/20 text-white"
            : "bg-black/5 border-black/10 hover:bg-black/10 text-primary"
        )}
      >
        <HiMiniShoppingBag className="h-3.5 w-3.5 " />
        <span className="text-sm font-medium">My Cart</span>
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#6b9b37] text-[10px] font-bold text-white">
          3
        </span>
      </button>

      {/* User Icon */}
      <button
        onClick={handleSignIn}
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md border transition-all duration-500",
          isWhite
            ? "bg-white/10 border-white/20 hover:bg-white/20 text-white"
            : "bg-black/5 border-black/10 hover:bg-black/10 text-primary"
        )}
      >
        <User className="h-4 w-4" />
      </button>
    </div>
  );
}