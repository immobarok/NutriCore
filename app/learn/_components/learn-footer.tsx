"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export function LearnFooter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="bg-[#1a3c1a] py-32 md:py-40">
      <div className="container mx-auto px-8 md:px-16 lg:px-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d4f291]/50 mb-6 block">
            Newsletter
          </span>
          <h2 className="text-4xl md:text-6xl font-semibold text-white leading-[1.05] tracking-tight mb-8">
            Science in your<br />
            <span className="italic font-light text-white/40">inbox.</span>
          </h2>
          <p className="text-lg text-white/40 mb-12 leading-relaxed">
            One email a week. Peer-reviewed research, explained for humans. No pseudoscience. No spam.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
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
              <span className="text-sm font-medium">You're on the list. Welcome.</span>
            </motion.div>
          )}

          <p className="mt-6 text-[11px] text-white/20">
            Unsubscribe anytime. Read our Privacy Policy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}