"use client";


import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff, UserPlus, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AuthSplitLayout } from "../layout";
import { SocialAuthButtons } from "../signin/_components/SocialAuthButtons";
import { authService } from "@/services/auth";
import { toast } from "sonner";
import { ApiError } from "@/services/api/errors";

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [termsAccepted, setTermsAccepted] = useState(false);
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

    if (!termsAccepted) {
      setFieldErrors({ terms: "You must agree to the Terms of Service and Privacy Policy" });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setFieldErrors({ confirmPassword: "Passwords do not match" });
      return;
    }

    setIsLoading(true);

    try {
      const payload = {
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        password: formData.password,
        confirm_password: formData.confirmPassword,
      };

      const response = await authService.register(payload);
      
      if (response && response.data) {
        toast.success(response.data.message || response.message || "Registration successful!");
        router.push("/signin");
      }
    } catch (error) {
      if (error instanceof ApiError) {
        const rawMessage = (error.raw as any)?.message;
        const newFieldErrors: Record<string, string> = {};

        const processErrorMsg = (msg: string) => {
          const lowerMsg = msg.toLowerCase();
          if (lowerMsg.includes("confirm_password") || lowerMsg.includes("passwords do not match")) {
            newFieldErrors.confirmPassword = msg;
          } else if (lowerMsg.includes("password")) {
            newFieldErrors.password = msg;
          } else if (lowerMsg.includes("email")) {
            newFieldErrors.email = msg;
          } else if (lowerMsg.includes("first name") || lowerMsg.includes("firstname")) {
            newFieldErrors.firstName = msg;
          } else if (lowerMsg.includes("last name") || lowerMsg.includes("lastname")) {
            newFieldErrors.lastName = msg;
          } else {
            toast.error(msg);
          }
        };

        if (Array.isArray(rawMessage)) {
          rawMessage.forEach((msg: string) => {
            processErrorMsg(msg);
          });
        }
        else if (error.message && error.message.includes(";")) {
          const splitErrors = error.message.split(";").map((e) => e.trim()).filter(Boolean);
          splitErrors.forEach((msg) => {
             processErrorMsg(msg);
          });
        } 
        else {
          processErrorMsg(error.message || "Registration failed. Please try again.");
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
    <AuthSplitLayout imagePosition="right">
      {/* Header */}
      <div className="space-y-2 text-center">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
          Create an account
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter your details to get started with Verdant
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
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName" className="text-foreground font-medium">
              First name
            </Label>
            <Input
              id="firstName"
              type="text"
              placeholder="John"
              className={`h-11 bg-muted/50 border-input focus:border-primary focus:ring-primary/20 transition-all ${
                fieldErrors.firstName ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""
              }`}
              required
              value={formData.firstName}
              onChange={handleChange}
              disabled={isLoading}
            />
            {fieldErrors.firstName && (
              <p className="text-sm text-red-500 mt-1">{fieldErrors.firstName}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName" className="text-foreground font-medium">
              Last name
            </Label>
            <Input
              id="lastName"
              type="text"
              placeholder="Doe"
              className={`h-11 bg-muted/50 border-input focus:border-primary focus:ring-primary/20 transition-all ${
                fieldErrors.lastName ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""
              }`}
              required
              value={formData.lastName}
              onChange={handleChange}
              disabled={isLoading}
            />
            {fieldErrors.lastName && (
              <p className="text-sm text-red-500 mt-1">{fieldErrors.lastName}</p>
            )}
          </div>
        </div>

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
          <Label htmlFor="password" className="text-foreground font-medium">
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a strong password"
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

        <div className="space-y-2">
          <Label htmlFor="confirmPassword" className="text-foreground font-medium">
            Confirm Password
          </Label>
          <div className="relative">
            <Input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="Confirm your password"
              className={`h-11 bg-muted/50 border-input focus:border-primary focus:ring-primary/20 transition-all pr-10 ${
                fieldErrors.confirmPassword ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""
              }`}
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              disabled={isLoading}
            />
          </div>
          {fieldErrors.confirmPassword && (
            <p className="text-sm text-red-500 mt-1">{fieldErrors.confirmPassword}</p>
          )}
        </div>

        <div className="flex flex-col space-y-1">
          <div className="flex flex-wrap items-start space-x-1 md:space-x-2">
            <Checkbox
              id="terms"
              checked={termsAccepted}
              onCheckedChange={(checked) => {
                setTermsAccepted(checked as boolean);
                if (checked && fieldErrors.terms) {
                  setFieldErrors({ ...fieldErrors, terms: "" });
                }
              }}
              className={`mt-0 md:mt-1 text-xs border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary ${
                fieldErrors.terms ? "border-red-500" : ""
              }`}
            />
            <Label
              htmlFor="terms"
              className="text-xs text-muted-foreground leading-relaxed cursor-pointer"
            >
              I agree to the{" "}
              <Link
                href="/terms"
                className="text-primary hover:underline font-medium"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="text-primary hover:underline font-medium"
              >
                Privacy Policy
              </Link>
            </Label>
          </div>
          {fieldErrors.terms && (
            <p className="text-xs text-red-500">{fieldErrors.terms}</p>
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
            <UserPlus className="w-4 h-4 mr-2" />
          )}
          {isLoading ? "Creating account..." : "Create account"}
        </Button>
      </form>

      {/* Footer */}
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/signin"
          className="font-medium text-primary hover:text-primary/80 hover:underline transition-colors"
        >
          Sign in
        </Link>
      </p>
    </AuthSplitLayout>
  );
}