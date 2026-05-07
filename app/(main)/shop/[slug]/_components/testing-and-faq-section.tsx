"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FlaskConical, Pill, ChevronDown, Clock } from "lucide-react";

// ─── Custom Gluten-Free Icon ───
function GlutenFreeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 2C7 2 4 6 4 10c0 3 2 5 4 6" />
      <path d="M12 2c5 0 8 4 8 8 0 3-2 5-4 6" />
      <path d="M8 22c0-4 1.5-8 4-8s4 4 4 8" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  );
}

// ─── Section 1: Rigorous Testing ───
const testingCards = [
  {
    icon: GlutenFreeIcon,
    title: "Formulated without gluten, soy, dairy, and corn",
  },
  {
    icon: FlaskConical,
    title: "Tested for heavy metals and free of glyphosate and AMPA",
  },
  {
    icon: Pill,
    title: "Formulated to comply with Prop. 65",
  },
];

function RigorousTestingSection() {
  return (
    <section className="w-full bg-[#eff1e4] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Heading */}
          <div className="lg:col-span-5">
            <h2 className="mb-4 text-3xl font-normal leading-tight text-[#1a2e1a] md:text-4xl">
              Rigorous testing that sets a higher standard.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#1a2e1a]/70">
              DS-01<sup>®</sup> is screened as a full formula for allergens,
              contaminants, and pesticides—because what&apos;s not in your
              supplement matters, too.
            </p>
          </div>

          {/* Right: Cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {testingCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center rounded-2xl bg-[#fafaf7] p-6 text-center shadow-sm"
                >
                  <card.icon className="mb-4 h-8 w-8 stroke-[1.5] text-[#1a2e1a]" />
                  <p className="text-xs font-medium leading-relaxed text-[#1a2e1a]/80">
                    {card.title}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Section 2: FAQ ───
const faqItems = [
  {
    question: "When will I feel something?",
    answer:
      "It is normal to feel effects in the digestive tract in as little as 24-48 hours. Other longer term benefits like cardiovascular health and gut immune function may take longer. As long as you continue your daily intake, those beneficial microbes are doing their work inside to program, sustain, and enhance your health.",
  },
  {
    question: "How do I take DS-01® Daily Synbiotic?",
    answer:
      "Take 2 capsules daily, with or without food, day or night. We recommend taking them at the same time each day to build a consistent routine.",
  },
  {
    question: "Why should I take DS-01® Daily Synbiotic?",
    answer:
      "DS-01® is a 2-in-1 probiotic + prebiotic formulated with 24 clinically and scientifically studied probiotic strains to support digestive, gut, heart, and skin health.",
  },
];

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="w-full  py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: Heading */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-normal leading-tight text-[#1a2e1a] md:text-4xl">
              Questions?
              <br />
              We&apos;re here to help.
            </h2>
          </div>

          {/* Right: Accordion */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#1a2e1a]/10">
              {faqItems.map((item, index) => {
                const isOpen = openIndex === index;

                return (
                  <div key={index} className="py-5">
                    <button
                      onClick={() => toggleItem(index)}
                      className="flex w-full items-center justify-between text-left"
                    >
                      <span
                        className={`text-sm font-semibold transition-colors ${
                          isOpen ? "text-[#1a2e1a]" : "text-[#1a2e1a]/80"
                        }`}
                      >
                        {item.question}
                      </span>
                      <span
                        className={`ml-4 text-lg text-[#1a2e1a] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      >
                        {isOpen ? (
                          <span className="block h-4 w-4 border-b-2 border-[#1a2e1a]" />
                        ) : (
                          <span className="text-lg font-light">+</span>
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-sm leading-relaxed text-[#1a2e1a]/70">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* View All */}
            <button className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#1a2e1a] transition-opacity hover:opacity-70">
              <Clock className="h-4 w-4" />
              View All
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Combined Export ───
export default function TestingAndFAQSection() {
  return (
    <main className="">
      <RigorousTestingSection />
      <FAQSection />
    </main>
  );
}
