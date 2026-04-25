"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Bookmark, ArrowRight } from "lucide-react";

const saved = [
  { title: "The Gut-Brain Axis Explained", category: "Neuroscience", progress: 65 },
  { title: "How to Read a Clinical Study", category: "Methodology", progress: 30 },
  { title: "Postbiotics vs. Probiotics", category: "Science", progress: 0 },
];

export function ReadingList() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="bg-[#fafaf8] py-32 md:py-40 border-t border-[#1a3c1a]/5">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <div className="grid lg:grid-cols-12 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="lg:col-span-4"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1a3c1a]/30 mb-4 block">
              Your List
            </span>
            <h2 className="text-4xl md:text-5xl font-semibold text-[#1a3c1a] tracking-tight mb-6">
              Saved for later
            </h2>
            <p className="text-base text-[#1a3c1a]/50 leading-relaxed">
              Articles you've bookmarked. We'll remember your place, even if you close the tab.
            </p>
          </motion.div>

          <div className="lg:col-span-8 space-y-4">
            {saved.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                className="group p-6 md:p-8 rounded-2xl bg-white border border-[#1a3c1a]/5 hover:border-[#1a3c1a]/10 hover:shadow-lg hover:shadow-[#1a3c1a]/3 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#1a3c1a]/40 mb-2 block">
                      {item.category}
                    </span>
                    <h3 className="text-lg md:text-xl font-medium text-[#1a3c1a] group-hover:text-[#1a3c1a]/80 transition-colors">
                      {item.title}
                    </h3>
                    {item.progress > 0 && (
                      <div className="mt-4 flex items-center gap-3">
                        <div className="flex-1 h-[2px] bg-[#1a3c1a]/5 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#d4f291] rounded-full transition-all"
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-[#1a3c1a]/30 font-mono">
                          {item.progress}%
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <Bookmark className="w-4 h-4 text-[#1a3c1a]/20 fill-[#1a3c1a]/10" />
                    <div className="w-8 h-8 rounded-full bg-[#1a3c1a]/5 flex items-center justify-center group-hover:bg-[#1a3c1a] transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 text-[#1a3c1a]/30 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}