"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

const comparisonRows = [
  {
    feature: "Clinically-studied 24-strain formula",
    ds01: true,
    other: "10 or less strains",
  },
  {
    feature: "Engineered for precision delivery to the colon",
    ds01: true,
    other: "Rarely validated\nto reach the gut",
  },
  {
    feature: "Clinically tested in multiple clinical trials",
    ds01: true,
    other: "Rare",
  },
  {
    feature: "Third-party tested for pesticides and allergens",
    ds01: true,
    other: "Rare",
  },
  {
    feature: "Vegan, gluten and nut tested, low FODMAP",
    ds01: true,
    other: "Rare",
  },
];

export default function DS01CompareSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

  // ── Mouse parallax for background image ──
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 100 };
  const bgX = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [30, -30]),
    springConfig,
  );
  const bgY = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [20, -20]),
    springConfig,
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set(clientX / innerWidth - 0.5);
      mouseY.set(clientY / innerHeight - 0.5);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // ── Intersection Observer for scroll animations ──
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold: 0.2 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden py-20 md:py-28 my-20"
    >
      <motion.div
        className="absolute inset-0 z-0"
        style={{ x: bgX, y: bgY, scale: 1.15 }}
      >
        <Image
          src="https://i.ibb.co.com/nq5Yh41v/Chat-GPT-Image-May-8-2026-06-03-13-AM.png"
          alt="Background texture"
          fill
          className="object-cover"
          priority
        />
      </motion.div>
      <div className="absolute inset-0 z-1 bg-primary/10" />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 0.15, scale: 1 } : {}}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute left-[18%] top-[45%] z-2 h-24 w-24 rounded-full bg-primary/1 blur-2xl md:h-32 md:w-32"
      />
      <div className="relative z-3 mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          {/* ── Left Heading ── */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h2 className="text-3xl font-normal leading-tight text-white md:text-4xl">
              How DS-01<sup className="text-lg">®</sup>
              <br />
              Compares:
            </h2>
          </motion.div>

          {/* ── Right Comparison Table ── */}
          <motion.div
            className="lg:col-span-9"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
              {/* Table Header */}
              <div className="grid grid-cols-[1fr_100px_120px] items-center border-b border-white/10 px-6 py-4 md:grid-cols-[1fr_140px_160px] md:px-8">
                <div />
                <div className="text-center">
                  <span className="inline-block rounded-full border border-white/30 px-3 py-1 text-xs font-semibold text-white">
                    DS-01<sup>®</sup>
                  </span>
                </div>
                <div className="text-center text-xs font-semibold text-white/80">
                  Other Probiotics
                </div>
              </div>

              {/* Table Rows */}
              {comparisonRows.map((row, index) => (
                <motion.div
                  key={row.feature}
                  className="group grid grid-cols-[1fr_100px_120px] items-center border-b border-white/5 px-6 py-5 last:border-b-0 md:grid-cols-[1fr_140px_160px] md:px-8"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.03)" }}
                >
                  {/* Feature Name */}
                  <span className="pr-4 text-sm font-medium text-white/90">
                    {row.feature}
                  </span>

                  {/* DS-01 Column - Highlighted */}
                  <div className="relative flex items-center justify-center">
                    {/* Subtle highlight background for DS-01 column */}
                    <div className="absolute inset-y-0 -inset-x-2 bg-[#4a7c4a]/20 md:-inset-x-4" />

                    <motion.div
                      className="relative z-10 h-3 w-3 rounded-full bg-white"
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 15,
                        delay: 0.6 + index * 0.1,
                      }}
                    />
                  </div>

                  {/* Other Probiotics Column */}
                  <div className="text-center">
                    <span className="whitespace-pre-line text-xs font-medium text-white/50">
                      {row.other}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
