"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";

const labelVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.4 + i * 0.15,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const capsuleVariant: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: 0.2,
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function CapsuleDiagram() {
  return (
    <div className="relative flex items-center justify-center min-h-[420px] md:min-h-[500px]">
      
      {/* Capsule Image */}
      <motion.div
        variants={capsuleVariant}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative w-[110px] md:w-[180px] h-[480px] md:h-[460px] z-10"
      >
        <Image
          src="https://i.ibb.co.com/Kc7dPgvW/Untitled-11.png"
          alt="Capsule"
          fill
          className="object-contain drop-shadow-2xl"
          unoptimized
        />
      </motion.div>

      {/* 🔥 OUTER CAPSULE → TOP LEFT */}
      <motion.div
        custom={0}
        variants={labelVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="absolute top-[8%] md:top-[12%] left-0 md:left-2 lg:left-6 max-w-[210px] text-left"
      >
        <div className="relative">
          <h4 className="text-[11px] font-bold uppercase tracking-widest text-white mb-2">
            OUTER CAPSULE
          </h4>
          <p className="text-xs text-white/80 leading-relaxed">
            Shields probiotics from stomach acid in the digestive tract, while
            delivering prebiotics to stimulate the growth of beneficial bacteria.
          </p>

          <div className="hidden md:block absolute top-6 -right-[4.5rem] w-16 border-t border-dashed border-white/40" />
        </div>
      </motion.div>

      <motion.div
        custom={1}
        variants={labelVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="absolute bottom-[8%] md:bottom-[10%] right-0 md:right-2 lg:right-6 max-w-[210px] text-left"
      >
        <div className="relative">
          <div className="hidden md:block absolute top-4 -left-[4.5rem] w-16 border-t border-dashed border-white/40" />

          <h4 className="text-[11px] font-bold uppercase tracking-widest text-white mb-2">
            INNER CAPSULE
          </h4>
          <p className="text-xs text-white/80 leading-relaxed">
            Delivers 24 live strains of probiotics to the colon, where
            they&apos;re needed most.
          </p>
        </div>
      </motion.div>
    </div>
  );
}