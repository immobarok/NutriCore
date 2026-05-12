"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export function LearnNewsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="relative w-full bg-[#1a3c1a] py-8 md:py-16 overflow-hidden">
      {/* Soft ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#d4f291]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 container mx-auto px-6 text-center max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Small label */}
          <p className="text-[#d4f291] text-xs font-semibold uppercase tracking-[0.2em] mb-8">
            The Seed Journal
          </p>

          {/* Headline */}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.05] tracking-tight mb-8">
            Science worth
            <br />
            <span className="italic font-serif text-[#d4f291]">subscribing</span> to.
          </h2>

          {/* Description */}
          <p className="text-white/70 text-base md:text-lg leading-relaxed mb-12 max-w-md mx-auto">
            One email a week. Microbiome research, gut health insights, and 
            member-only updates — no noise.
          </p>

          {/* Form */}
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubmitted(true);
                }}
                className="relative max-w-md mx-auto"
              >
                <div className="flex items-center bg-white/5 border border-white/10 rounded-full p-1.5 pl-6 backdrop-blur-sm focus-within:border-[#d4f291]/30 transition-colors duration-300">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="flex-1 bg-transparent text-white text-sm placeholder:text-white/70 focus:outline-none py-3"
                  />
                  <button
                    type="submit"
                    className="group flex items-center justify-center gap-2 bg-[#d4f291] hover:bg-[#c5e882] text-[#1a3c1a] rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 shrink-0"
                  >
                    <span className="hidden sm:inline">Subscribe</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-3 text-[#d4f291]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d4f291]/15">
                  <Check className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium">Welcome to the list.</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Trust line */}
          <p className="mt-8 text-white/70 text-xs">
            Join 50,000+ readers. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>

      {/* Decorative corner elements */}
      <div className="absolute top-12 left-12 w-px h-16 bg-linear-to-b from-white/10 to-transparent hidden lg:block" />
      <div className="absolute top-12 left-12 h-px w-16 bg-linear-to-r from-white/10 to-transparent hidden lg:block" />
      <div className="absolute bottom-12 right-12 w-px h-16 bg-linear-to-t from-white/10 to-transparent hidden lg:block" />
      <div className="absolute bottom-12 right-12 h-px w-16 bg-linear-to-l from-white/10 to-transparent hidden lg:block" />
    </section>
  );
}