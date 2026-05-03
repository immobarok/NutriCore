import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignInPage() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-heading text-[oklch(0.24_0.072_138.5)]">Welcome Back</h1>
        <p className="text-[oklch(0.5_0.03_138.5)] text-sm">
          Please enter your details to sign in to your account.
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

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-[oklch(0.24_0.072_138.5)]" htmlFor="password">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs text-[oklch(0.24_0.072_138.5)] hover:underline font-medium"
            >
              Forgot password?
            </Link>
          </div>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            className="h-11 rounded-xl border-[oklch(0.90_0.02_138.5)] focus-visible:ring-[oklch(0.24_0.072_138.5)]"
            required
          />
        </div>

        <Button
          type="submit"
          className="w-full bg-[oklch(0.24_0.072_138.5)] hover:bg-[oklch(0.24_0.072_138.5)]/90 text-white rounded-xl h-11 text-base font-medium transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          Sign In
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-[oklch(0.90_0.02_138.5)]" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white/50 px-2 text-[oklch(0.5_0.03_138.5)]">
            Or continue with
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Button variant="outline" className="rounded-xl border-[oklch(0.90_0.02_138.5)] hover:bg-[oklch(0.93_0.03_138.5)]">
          Google
        </Button>
        <Button variant="outline" className="rounded-xl border-[oklch(0.90_0.02_138.5)] hover:bg-[oklch(0.93_0.03_138.5)]">
          Apple
        </Button>
      </div>

      <p className="text-center text-sm text-[oklch(0.5_0.03_138.5)]">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-[oklch(0.24_0.072_138.5)] font-semibold hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
