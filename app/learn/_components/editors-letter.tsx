"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function EditorsLetter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative bg-[#fafaf8] py-32 md:py-40">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Sticky label */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:sticky lg:top-32"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1a3c1a]/30 mb-4 block">
                Editor's Letter
              </span>
              <div className="w-12 h-px bg-[#1a3c1a]/15 mb-6" />
              <p className="text-xs text-[#1a3c1a]/40 leading-relaxed">
                From the desk of Dr. Maria Fernandez, Chief Science Editor
              </p>
            </motion.div>
          </div>

          {/* Main letter */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-[6rem] md:text-[8rem] font-serif text-[#1a3c1a]/10 leading-none float-left mr-4 mt-[-20px]">
                "
              </span>
              <p className="text-xl md:text-2xl text-[#1a3c1a]/80 leading-[1.6] font-light">
                We started this library because we were tired of pseudoscience dressed in white coats. Every article here is written by a scientist, fact-checked by a peer, and edited for humans — not academics.
              </p>
              <p className="mt-6 text-lg text-[#1a3c1a]/50 leading-[1.7]">
                The microbiome isn't a trend. It's the foundation of human health. And understanding it shouldn't require a Ph.D.
              </p>
            </motion.div>
          </div>

          {/* Side note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="lg:col-span-3 lg:pt-24"
          >
            <div className="p-6 rounded-2xl bg-[#1a3c1a]/[0.02] border border-[#1a3c1a]/5">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1a3c1a]/30 mb-3 block">
                Our Standard
              </span>
              <ul className="space-y-3">
                {[
                  "Written by practicing scientists",
                  "Peer-reviewed before publishing",
                  "Updated when new evidence emerges",
                  "No sponsored content, ever",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-[#1a3c1a]/50 leading-relaxed"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#d4f291] mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}