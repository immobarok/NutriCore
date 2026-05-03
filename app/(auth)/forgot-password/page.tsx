"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronLeft, Mail } from "lucide-react";
import { AuthSplitLayout } from "../layout";

export default function ForgotPasswordPage() {
  return (
    <AuthSplitLayout imagePosition="left">
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
            Forgot Password?
          </h1>
          <p className="text-sm text-muted-foreground">
            Enter your email and we&apos;ll send you a link to reset your password.
          </p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground font-medium">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              className="h-11 bg-muted/50 border-input focus:border-primary focus:ring-primary/20 transition-all"
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all hover:shadow-lg hover:shadow-primary/25"
          >
            <Mail className="w-4 h-4 mr-2" />
            Send Reset Link
          </Button>
        </form>

        <div className="text-center">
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
