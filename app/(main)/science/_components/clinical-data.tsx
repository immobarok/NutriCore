"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

function AnimatedCounter({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  {
    value: 17,
    suffix: "x",
    label: "Increase in healthy bacteria survivability with ViaCap®",
    detail: "vs. standard capsules",
  },
  {
    value: 24,
    suffix: "",
    label: "Live probiotic strains per dose",
    detail: "Each strain ID-verified and whole-genome sequenced",
  },
  {
    value: 53,
    suffix: "%",
    label: "Reduction in bloating within 2 weeks",
    detail: "Clinically measured in DS-01® trial participants",
  },
  {
    value: 100,
    suffix: "%",
    label: "Strains with published safety data",
    detail: "All strains have GRAS or QPS status",
  },
];

export function ClinicalData() {
  return (
    <section className="w-full bg-[#1a3c1a] py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16 md:mb-24">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#d4f291]/60 mb-4 block">
            Clinical Evidence
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold text-white leading-[1.05] tracking-tight">
            Validated by data.<br />
            Not just claims.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-white/10 rounded-3xl overflow-hidden">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-[#1a3c1a] p-8 md:p-12 group hover:bg-[#1e4520] transition-colors duration-500"
            >
              <div className="text-5xl md:text-6xl lg:text-7xl font-light text-[#d4f291] mb-4">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-lg text-white font-medium mb-2">
                {stat.label}
              </p>
              <p className="text-sm text-white/40">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}