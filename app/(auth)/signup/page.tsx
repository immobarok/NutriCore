import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignUpPage() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-heading text-[oklch(0.24_0.072_138.5)]">Create Account</h1>
        <p className="text-[oklch(0.5_0.03_138.5)] text-sm">
          Join NutriCore today and start your journey to a healthier you.
        </p>
      </div>

      <form className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-[oklch(0.24_0.072_138.5)]" htmlFor="firstName">
              First Name
            </label>
            <Input
              id="firstName"
              placeholder="John"
              className="h-11 rounded-xl border-[oklch(0.90_0.02_138.5)] focus-visible:ring-[oklch(0.24_0.072_138.5)]"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-[oklch(0.24_0.072_138.5)]" htmlFor="lastName">
              Last Name
            </label>
            <Input
              id="lastName"
              placeholder="Doe"
              className="h-11 rounded-xl border-[oklch(0.90_0.02_138.5)] focus-visible:ring-[oklch(0.24_0.072_138.5)]"
              required
            />
          </div>
        </div>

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
          <label className="text-sm font-medium text-[oklch(0.24_0.072_138.5)]" htmlFor="password">
            Password
          </label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            className="h-11 rounded-xl border-[oklch(0.90_0.02_138.5)] focus-visible:ring-[oklch(0.24_0.072_138.5)]"
            required
          />
          <p className="text-[10px] text-[oklch(0.5_0.03_138.5)] px-1">
            Must be at least 8 characters long.
          </p>
        </div>

        <Button
          type="submit"
          className="w-full bg-[oklch(0.24_0.072_138.5)] hover:bg-[oklch(0.24_0.072_138.5)]/90 text-white rounded-xl h-11 text-base font-medium transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          Create Account
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-[oklch(0.90_0.02_138.5)]" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white/50 px-2 text-[oklch(0.5_0.03_138.5)]">
            Or sign up with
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
        Already have an account?{" "}
        <Link href="/signin" className="text-[oklch(0.24_0.072_138.5)] font-semibold hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
