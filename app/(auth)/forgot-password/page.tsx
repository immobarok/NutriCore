import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-heading text-[oklch(0.24_0.072_138.5)]">Forgot Password?</h1>
        <p className="text-[oklch(0.5_0.03_138.5)] text-sm">
          No worries! Enter your email and we&apos;ll send you a link to reset your password.
        </p>
      </div>

      <form className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-[oklch(0.24_0.072_138.5)]" htmlFor="email">
            Email Address
          </label>
          <Input
            id="email"
            type="email"
            placeholder="name@example.com"
            className="h-11 rounded-xl border-[oklch(0.90_0.02_138.5)] focus-visible:ring-[oklch(0.24_0.072_138.5)]"
            required
          />
        </div>

        <Button
          type="submit"
          className="w-full bg-[oklch(0.24_0.072_138.5)] hover:bg-[oklch(0.24_0.072_138.5)]/90 text-white rounded-xl h-11 text-base font-medium transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          Send Reset Link
        </Button>
      </form>

      <div className="text-center">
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
