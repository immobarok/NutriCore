"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

export default function VerifyOTPPage() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value.slice(-1);
    }
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input if value is entered
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("OTP submitted:", otp.join(""));
    // Add verification logic here
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-heading text-[oklch(0.24_0.072_138.5)]">Verify OTP</h1>
        <p className="text-[oklch(0.5_0.03_138.5)] text-sm">
          We&apos;ve sent a 6-digit code to your email. Please enter it below to verify your account.
        </p>
      </div>

      <form className="space-y-8" onSubmit={handleSubmit}>
        <div className="flex justify-between gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              ref={(el) => { inputRefs.current[index] = el; }}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-14 text-center text-2xl font-bold rounded-xl border border-[oklch(0.90_0.02_138.5)] bg-white/50 focus:border-[oklch(0.24_0.072_138.5)] focus:ring-4 focus:ring-[oklch(0.24_0.072_138.5)]/10 outline-none transition-all"
            />
          ))}
        </div>

        <Button
          type="submit"
          disabled={otp.some((digit) => !digit)}
          className="w-full bg-[oklch(0.24_0.072_138.5)] hover:bg-[oklch(0.24_0.072_138.5)]/90 text-white rounded-xl h-11 text-base font-medium transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:scale-100"
        >
          Verify Account
        </Button>
      </form>

      <div className="text-center space-y-4">
        <p className="text-sm text-[oklch(0.5_0.03_138.5)]">
          Didn&apos;t receive the code?{" "}
          <button className="text-[oklch(0.24_0.072_138.5)] font-semibold hover:underline">
            Resend Code
          </button>
        </p>
        
        <Link 
          href="/signin" 
          className="inline-flex items-center text-sm text-[oklch(0.5_0.03_138.5)] hover:text-[oklch(0.24_0.072_138.5)] transition-colors"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to Sign In
        </Link>
      </div>
    </div>
  );
}
