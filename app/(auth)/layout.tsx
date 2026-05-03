import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/shared/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[oklch(0.990_0.006_109)]">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[oklch(0.24_0.072_138.5)]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[oklch(0.24_0.072_138.5)]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md space-y-8">
        <div className="flex flex-col items-center">
          <Logo />
        </div>
        
        <div className="bg-white/50 backdrop-blur-xl border border-[oklch(0.90_0.02_138.5)] p-8 shadow-2xl shadow-[oklch(0.24_0.072_138.5)]/5 rounded-[30px] animate-fade-in">
          {children}
        </div>

        <div className="text-center text-sm text-[oklch(0.5_0.03_138.5)]">
          &copy; {new Date().getFullYear()} NutriCore. All rights reserved.
        </div>
      </div>
    </div>
  );
}
