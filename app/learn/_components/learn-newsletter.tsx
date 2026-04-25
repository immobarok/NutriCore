"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Mail } from "lucide-react";

export function LearnNewsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="relative py-24 md:py-32 bg-[#1a3c1a] overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, #d4f291 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative container mx-auto px-6 sm:px-8 lg:px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-[#d4f291]/10 flex items-center justify-center border border-[#d4f291]/20">
            <Mail className="w-7 h-7 text-[#d4f291]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold text-white leading-[1.05] tracking-tight mb-6">
            Get the science<br />
            <span className="text-[#d4f291]">in your inbox.</span>
          </h2>
          <p className="text-lg text-white/40 mb-10">
            Weekly reads on microbiome health, written by scientists.
          </p>

          {!submitted ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white placeholder:text-white/20 text-sm focus:outline-none focus:border-[#d4f291]/30 transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-4 rounded-full bg-[#d4f291] hover:bg-[#c5e882] text-[#1a3c1a] text-sm font-semibold transition-colors flex items-center justify-center gap-2"
              >
                Subscribe
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#d4f291]/10 border border-[#d4f291]/20 text-[#d4f291]"
            >
              <Check className="w-4 h-4" />
              <span className="text-sm font-medium">You're on the list.</span>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}