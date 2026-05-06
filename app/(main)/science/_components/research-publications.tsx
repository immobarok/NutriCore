"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import Link from "next/link";

const publications = [
  {
    title: "A randomized, double-blind, placebo-controlled trial of DS-01® in healthy adults",
    journal: "Journal of Gastroenterology & Hepatology",
    year: "2024",
    finding: "Significant reduction in bloating and gas within 14 days",
    doi: "10.xxxx/jgh.2024",
  },
  {
    title: "Survivability of ViaCap® encapsulated probiotics through simulated gastric conditions",
    journal: "International Journal of Pharmaceutics",
    year: "2023",
    finding: "17x increase in viable CFU reaching the colon vs. standard capsules",
    doi: "10.xxxx/ijpharm.2023",
  },
  {
    title: "Impact of multi-strain synbiotic on gut microbiome diversity",
    journal: "Nature Communications",
    year: "2023",
    finding: "Measurable increase in alpha-diversity at 30 days",
    doi: "10.xxxx/ncomms.2023",
  },
  {
    title: "Safety and tolerability of DS-01® in a 6-month open-label extension",
    journal: "Clinical Nutrition",
    year: "2022",
    finding: "No adverse events. Continued improvement in bowel regularity.",
    doi: "10.xxxx/clnu.2022",
  },
];

export function ResearchPublications() {
  return (
    <section className="w-full bg-[#f0efe9] py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1a3c1a]/40 mb-4 block">
            Publications
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold text-[#1a3c1a] leading-[1.05] tracking-tight">
            Peer-reviewed.<br />
            Published. Repeatable.
          </h2>
        </div>

        <div className="space-y-0">
          {publications.map((pub, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group border-t border-[#1a3c1a]/10 py-8 md:py-10"
            >
              <Link
                href={`https://doi.org/${pub.doi}`}
                target="_blank"
                className="flex flex-col md:flex-row md:items-start justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <FileText className="w-4 h-4 text-[#1a3c1a]/30" />
                    <span className="text-xs text-[#1a3c1a]/40 font-medium">
                      {pub.journal} • {pub.year}
                    </span>
                  </div>
                  <h3 className="text-lg md:text-xl font-medium text-[#1a3c1a] group-hover:text-[#1a3c1a]/80 transition-colors mb-2">
                    {pub.title}
                  </h3>
                  <p className="text-sm text-[#1a3c1a]/60">
                    <span className="text-[#1a3c1a] font-medium">Key finding:</span> {pub.finding}
                  </p>
                </div>
                <div className="flex-shrink-0 w-10 h-10 rounded-full border border-[#1a3c1a]/10 flex items-center justify-center group-hover:bg-[#1a3c1a] group-hover:border-[#1a3c1a] transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 text-[#1a3c1a]/40 group-hover:text-white transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}