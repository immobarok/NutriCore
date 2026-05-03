"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Eye, EyeOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setIsSuccess(true);
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-heading text-[oklch(0.24_0.072_138.5)]">Reset Password</h1>
        <p className="text-[oklch(0.5_0.03_138.5)] text-sm">
          Please enter your new password below.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-sm font-medium text-[oklch(0.24_0.072_138.5)]" htmlFor="password">
            New Password
          </label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className="h-11 rounded-xl border-[oklch(0.90_0.02_138.5)] focus-visible:ring-[oklch(0.24_0.072_138.5)] pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[oklch(0.5_0.03_138.5)] hover:text-[oklch(0.24_0.072_138.5)]"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-[oklch(0.24_0.072_138.5)]" htmlFor="confirmPassword">
            Confirm Password
          </label>
          <div className="relative">
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="••••••••"
              className="h-11 rounded-xl border-[oklch(0.90_0.02_138.5)] focus-visible:ring-[oklch(0.24_0.072_138.5)] pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[oklch(0.5_0.03_138.5)] hover:text-[oklch(0.24_0.072_138.5)]"
            >
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          className="w-full bg-[oklch(0.24_0.072_138.5)] hover:bg-[oklch(0.24_0.072_138.5)]/90 text-white rounded-xl h-11 text-base font-medium transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          Reset Password
        </Button>
      </form>

      {/* Success Modal */}
      <AnimatePresence>
        {isSuccess && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setIsSuccess(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-[30px] p-8 shadow-2xl border border-[oklch(0.90_0.02_138.5)] text-center space-y-6"
            >
              <div className="flex justify-center">
                <div className="w-20 h-20 rounded-full bg-[oklch(0.24_0.072_138.5)]/10 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-[oklch(0.24_0.072_138.5)]" />
                </div>
              </div>
              
              <div className="space-y-2">
                <h2 className="text-2xl font-heading text-[oklch(0.24_0.072_138.5)]">Success!</h2>
                <p className="text-[oklch(0.5_0.03_138.5)] text-sm">
                  Your password has been reset successfully. You can now sign in with your new password.
                </p>
              </div>

              <Link href="/signin" className="block">
                <Button className="w-full bg-[oklch(0.24_0.072_138.5)] hover:bg-[oklch(0.24_0.072_138.5)]/90 text-white rounded-xl h-11">
                  Go to Sign In
                </Button>
              </Link>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
