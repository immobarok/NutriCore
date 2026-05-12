"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, Mail, ArrowRight, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { authService } from "@/services/auth/auth.service";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function AdminLoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await authService.login({ email, password });
      if (response && response.data) {
        toast.success("Logged in successfully!");
        router.push("/dashboard");
      }
    } catch (error: any) {
      toast.error(error?.message || "Invalid credentials provided!!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f4f4ef] px-4">
      <div className="w-full max-w-md">
        {/* Logo / Brand */}
        <div className="mb-8 text-center">
          
          <h1 className="text-2xl font-normal text-[#1a2e1a]">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-[#1a2e1a]/60">
            Sign in to manage your account
          </p>
        </div>

        {/* Login Card */}
        <Card className="border-0 bg-white shadow-xl shadow-[#1a2e1a]/5">
          <CardHeader className="pb-0 pt-6" />
          <CardContent className="p-6 pt-2">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-sm font-medium text-[#1a2e1a]"
                >
                  Email address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1a2e1a]/40" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@seed.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-11 border-[#1a2e1a]/10 bg-[#fafaf7] pl-10 text-[#1a2e1a] placeholder:text-[#1a2e1a]/30 focus-visible:border-[#1a2e1a]/30 focus-visible:ring-[#1a2e1a]/20"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="text-sm font-medium text-[#1a2e1a]"
                >
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1a2e1a]/40" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-11 border-[#1a2e1a]/10 bg-[#fafaf7] pl-10 pr-10 text-[#1a2e1a] placeholder:text-[#1a2e1a]/30 focus-visible:border-[#1a2e1a]/30 focus-visible:ring-[#1a2e1a]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1a2e1a]/40 transition-colors hover:text-[#1a2e1a]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me + Forgot Password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    className="border-[#1a2e1a]/20 data-[state=checked]:border-[#1a2e1a] data-[state=checked]:bg-[#1a2e1a]"
                  />
                  <Label
                    htmlFor="remember"
                    className="cursor-pointer text-xs font-normal text-[#1a2e1a]/70"
                  >
                    Remember me
                  </Label>
                </div>
                <a
                  href="#"
                  className="text-xs font-medium text-[#1a2e1a] underline underline-offset-2 transition-opacity hover:opacity-70"
                >
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="h-11 w-full bg-[#1a2e1a] text-white transition-all hover:bg-[#1a2e1a]/90 disabled:opacity-50"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Signing in...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Sign in
                    <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="mt-8 text-center text-xs text-[#1a2e1a]/40">
          Protected by industry-standard encryption.
        </p>
      </div>
    </div>
  );
}
