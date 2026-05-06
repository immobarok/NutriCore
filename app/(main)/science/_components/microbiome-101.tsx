"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const topics = [
  {
    id: "what",
    number: "01",
    question: "What is the microbiome?",
    answer:
      "Your microbiome is the community of 38 trillion microorganisms living in and on your body. The majority reside in your gut, where they influence digestion, immunity, mood, skin health, and even cognitive function. It's an ecosystem as complex as any rainforest.",
  },
  {
    id: "why",
    number: "02",
    question: "Why do probiotics matter?",
    answer:
      "Probiotics are live microorganisms that, when administered in adequate amounts, confer a health benefit on the host. Not all probiotics are equal — strain specificity matters. A Lactobacillus strain for dairy fermentation is not the same as one clinically validated for gut health.",
  },
  {
    id: "via",
    number: "03",
    question: "What is ViaCap® technology?",
    answer:
      "Our nested capsule-in-capsule technology protects probiotics from stomach acid. The outer capsule delivers prebiotics to feed beneficial bacteria, while the inner capsule shields live strains until they reach your colon — where they're needed most. This increases survivability by 17x.",
  },
  {
    id: "synbiotic",
    number: "04",
    question: "What is a synbiotic?",
    answer:
      "A synbiotic combines probiotics (live beneficial bacteria) with prebiotics (food for those bacteria) in a single formulation. The synergy between them enhances colonization and efficacy beyond what either could achieve alone.",
  },
  {
    id: "strains",
    number: "05",
    question: "Why strain specificity matters",
    answer:
      "The benefits of probiotics are strain-specific, not species-specific. Lactobacillus rhamnosus GG supports immune function. Lactobacillus rhamnosus LB21 supports vaginal health. Same species, different strains, different outcomes. We select each strain for its clinically demonstrated function.",
  },
];

export function Microbiome101() {
  const [openId, setOpenId] = useState<string | null>("what");

  return (
    <section className="w-full bg-[#fafaf8] py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Sticky Label */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1a3c1a]/40 mb-4 block">
                Education
              </span>
              <h2 className="text-4xl md:text-5xl font-semibold text-[#1a3c1a] leading-[1.05] tracking-tight">
                Microbiome<br />101
              </h2>
              <p className="mt-6 text-base text-[#1a3c1a]/60 leading-relaxed">
                The fundamentals of microbial health, explained without the jargon.
              </p>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-8">
            <div className="space-y-0">
              {topics.map((topic, index) => (
                <div
                  key={topic.id}
                  className="border-b border-[#1a3c1a]/10"
                >
                  <button
                    onClick={() => setOpenId(openId === topic.id ? null : topic.id)}
                    className="w-full flex items-start gap-6 py-8 text-left group"
                  >
                    <span className="text-sm font-mono text-[#1a3c1a]/30 mt-1">
                      {topic.number}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-xl md:text-2xl font-medium text-[#1a3c1a] group-hover:text-[#1a3c1a]/80 transition-colors">
                          {topic.question}
                        </h3>
                        <motion.div
                          animate={{ rotate: openId === topic.id ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="flex-shrink-0 w-8 h-8 rounded-full border border-[#1a3c1a]/15 flex items-center justify-center group-hover:border-[#1a3c1a]/30 transition-colors"
                        >
                          {openId === topic.id ? (
                            <Minus className="w-3.5 h-3.5 text-[#1a3c1a]" />
                          ) : (
                            <Plus className="w-3.5 h-3.5 text-[#1a3c1a]" />
                          )}
                        </motion.div>
                      </div>
                      
                      <AnimatePresence>
                        {openId === topic.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pt-4 pb-2 text-base text-[#1a3c1a]/70 leading-relaxed max-w-2xl">
                              {topic.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}