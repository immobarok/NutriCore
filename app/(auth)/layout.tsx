"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Leaf } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface AuthSplitLayoutProps {
  children: ReactNode;
  imagePosition?: "left" | "right";
  imageSrc?: string;
  imageAlt?: string;
}

export function AuthSplitLayout({
  children,
  imagePosition = "left",
  imageSrc = "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1000&auto=format&fit=crop",
  imageAlt = "Authentication illustration",
}: AuthSplitLayoutProps) {
  const isImageLeft = imagePosition === "left";

  return (
    <div className="min-h-screen w-full bg-background flex">
      {/* Image Section */}
      <div
        className={cn(
          "hidden lg:flex lg:w-1/2 relative overflow-hidden",
          isImageLeft ? "order-1" : "order-2"
        )}
      >
        <div className="absolute inset-0 bg-primary/10 z-10" />
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={1000}
          height={1000}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay Content */}
        <div className="relative z-20 flex flex-col justify-between p-12 text-primary-foreground">
          <Link href="/" className="flex items-center gap-2 animate-fade-in">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-heading text-2xl font-bold tracking-tight">
              Verdant
            </span>
          </Link>
          
          <div className="space-y-4 animate-fade-in">
            <blockquote className="font-heading text-3xl leading-relaxed">
              &quot;Nature does not hurry, yet everything is accomplished.&quot;
            </blockquote>
            <p className="text-primary-foreground/80 font-sans">
              Join our community of mindful creators.
            </p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div
        className={cn(
          "w-full lg:w-1/2 flex flex-col justify-center items-center p-6 sm:p-12 lg:p-24 relative",
          isImageLeft ? "order-2" : "order-1"
        )}
      >
        {/* Mobile Logo */}
        <div className="lg:hidden absolute top-6 left-6 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Leaf className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-heading text-xl font-bold">Verdant</span>
        </div>

        <div className="w-full max-w-sm space-y-6 animate-fade-in">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}