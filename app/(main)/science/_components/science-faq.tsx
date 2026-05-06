"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How are your strains different from grocery store probiotics?",
    a: "Most commercial probiotics use generic strains selected for manufacturing efficiency, not clinical efficacy. Our strains are chosen based on peer-reviewed evidence for specific health outcomes, then ID-verified through whole-genome sequencing to ensure you get exactly what's on the label.",
  },
  {
    q: "What does 'clinically studied' actually mean?",
    a: "It means the specific strain in our formulation has been tested in human clinical trials — typically randomized, double-blind, placebo-controlled studies — and demonstrated a statistically significant health benefit at the dose we provide.",
  },
  {
    q: "Why don't you use more CFUs?",
    a: "More isn't always better. CFU count is a measure of quantity, not quality. A high-CFU product with unverified strains is less valuable than a precise formulation of clinically validated strains at their demonstrated effective dose. We optimize for efficacy, not marketing numbers.",
  },
  {
    q: "How do you ensure the bacteria survive stomach acid?",
    a: "Our ViaCap® technology uses a nested capsule design. The outer capsule shields from stomach acid and delivers prebiotics. The inner capsule releases live probiotics in the colon. Independent testing shows 17x greater survivability compared to standard vegetable capsules.",
  },
  {
    q: "Are your products tested for contaminants?",
    a: "Every batch is third-party tested for heavy metals, allergens, pathogens, and potency. We publish Certificates of Analysis (COAs) for full transparency. Our facilities are NSF-certified and operate under cGMP guidelines.",
  },
];

export function ScienceFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full bg-[#fafaf8] py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1a3c1a]/40 mb-4 block">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold text-[#1a3c1a] leading-[1.05] tracking-tight">
            Questions worth<br />answering properly.
          </h2>
        </div>

        <div className="space-y-0">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-[#1a3c1a]/10">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-start gap-4 py-7 text-left group"
              >
                <span className="text-sm font-mono text-[#1a3c1a]/30 mt-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-medium text-[#1a3c1a] group-hover:text-[#1a3c1a]/80 transition-colors">
                      {faq.q}
                    </h3>
                    <motion.div
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      className="flex-shrink-0"
                    >
                      {openIndex === index ? (
                        <Minus className="w-4 h-4 text-[#1a3c1a]" />
                      ) : (
                        <Plus className="w-4 h-4 text-[#1a3c1a]/40" />
                      )}
                    </motion.div>
                  </div>
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden text-base text-[#1a3c1a]/60 leading-relaxed pt-4"
                      >
                        {faq.a}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}