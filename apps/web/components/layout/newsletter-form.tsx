"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubmitting(true);
    // Replace with your newsletter API
    await new Promise((resolve) => setTimeout(resolve, 800));
    setEmail("");
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div className="relative">
        <Input
          type="email"
          placeholder="Sign Up For Our Newsletter"
          value={email}
          onChange={(e: any) => setEmail(e.target.value)}
          className="h-12 rounded-xl border-2 border-primary-foreground/20 bg-transparent text-primary-foreground placeholder:text-primary-foreground/50 pr-12 focus-visible:ring-primary-foreground/30 focus-visible:border-primary-foreground/40"
        />
        <Button
          type="submit"
          size="icon"
          disabled={isSubmitting}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 w-9 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground"
        >
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}