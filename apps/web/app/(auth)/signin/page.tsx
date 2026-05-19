"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Eye, EyeOff, LogIn, Loader2 } from "lucide-react";
import Link from "next/link";
import { Suspense, useState, FormEvent, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthSplitLayout } from "../layout";
import { SocialAuthButtons } from "./_components/SocialAuthButtons";
import { authService } from "@/services/auth";
import { toast } from "sonner";
import { ApiError } from "@/services/api/errors";

function SignInPageContent() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get("error") === "forbidden") {
      toast.error("Forbidden Access: You do not have permission to view the dashboard.");
    }
  }, [searchParams]);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    if (fieldErrors[e.target.id]) {
      setFieldErrors({ ...fieldErrors, [e.target.id]: "" });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setIsLoading(true);

    try {
      const response = await authService.login(formData);
      
      if (response && response.data) {
        toast.success("Logged in successfully!");
        router.push("/"); 
      }
    } catch (error) {
      if (error instanceof ApiError) {
        const rawMessage = (error.raw as any)?.message;
        const newFieldErrors: Record<string, string> = {};

        // Helper to map error messages to specific fields
        const mapErrorToField = (msg: string) => {
          const lowerMsg = msg.toLowerCase();
          if (lowerMsg.includes("email") || lowerMsg.includes("user")) {
            newFieldErrors.email = msg;
          } else if (lowerMsg.includes("password") || lowerMsg.includes("credentials")) {
            newFieldErrors.password = msg;
          } else {
            toast.error(msg);
          }
        };

        if (Array.isArray(rawMessage)) {
          rawMessage.forEach((msg: string) => mapErrorToField(msg));
        } else if (error.message && error.message.includes(";")) {
          error.message.split(";").map((e) => e.trim()).filter(Boolean).forEach((msg) => {
             mapErrorToField(msg);
          });
        } else if (error.message) {
           mapErrorToField(error.message);
        } else {
          toast.error("Invalid credentials provided!!");
        }

        if (Object.keys(newFieldErrors).length > 0) {
          setFieldErrors(newFieldErrors);
        }
      } else {
        toast.error("An unexpected error occurred. Please try again later.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthSplitLayout imagePosition="left">
      {/* Header */}
      <div className="space-y-2 text-center">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
          Welcome back
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter your credentials to access your account
        </p>
      </div>

      {/* Social Login */}
      <SocialAuthButtons />

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <Separator className="w-full" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>
      </div>

      {/* Form */}
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-foreground font-medium">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="name@example.com"
            className={`h-11 bg-muted/50 border-input focus:border-primary focus:ring-primary/20 transition-all ${
              fieldErrors.email ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""
            }`}
            required
            value={formData.email}
            onChange={handleChange}
            disabled={isLoading}
          />
          {fieldErrors.email && (
            <p className="text-sm text-red-500 mt-1">{fieldErrors.email}</p>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password" className="text-foreground font-medium">
              Password
            </Label>
            <Link
              href="/forgot-password"
              className="text-xs text-primary hover:text-primary/80 hover:underline transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className={`h-11 bg-muted/50 border-input focus:border-primary focus:ring-primary/20 transition-all pr-10 ${
                fieldErrors.password ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""
              }`}
              required
              value={formData.password}
              onChange={handleChange}
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          {fieldErrors.password && (
            <p className="text-sm text-red-500 mt-1">{fieldErrors.password}</p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all hover:shadow-lg hover:shadow-primary/25"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <LogIn className="w-4 h-4 mr-2" />
          )}
          {isLoading ? "Signing in..." : "Sign in"}
        </Button>
      </form>

      {/* Footer */}
      <p className="text-center text-sm text-muted-foreground">
        Don't have an account?{" "}
        <Link
          href="/signup"
          className="font-medium text-primary hover:text-primary/80 hover:underline transition-colors"
        >
          Create an account
        </Link>
      </p>
    </AuthSplitLayout>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={null}>
      <SignInPageContent />
    </Suspense>
  );
}
