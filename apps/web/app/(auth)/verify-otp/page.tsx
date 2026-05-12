"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ShieldCheck } from "lucide-react";
import { AuthSplitLayout } from "../layout";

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
  };

  return (
    <AuthSplitLayout imagePosition="right">
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
            Verify OTP
          </h1>
          <p className="text-sm text-muted-foreground">
            We&apos;ve sent a 6-digit code to your email.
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
                className="w-full h-14 text-center text-2xl font-bold rounded-xl border border-input bg-muted/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
              />
            ))}
          </div>

          <Button
            type="submit"
            disabled={otp.some((digit) => !digit)}
            className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all hover:shadow-lg hover:shadow-primary/25 disabled:opacity-50"
          >
            <ShieldCheck className="w-4 h-4 mr-2" />
            Verify Account
          </Button>
        </form>

        <div className="text-center space-y-4">
          <p className="text-sm text-muted-foreground">
            Didn&apos;t receive the code?{" "}
            <button className="text-primary font-semibold hover:underline">
              Resend Code
            </button>
          </p>
          
          <Link 
            href="/signin" 
            className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Sign In
          </Link>
        </div>
      </div>
    </AuthSplitLayout>
  );
}
