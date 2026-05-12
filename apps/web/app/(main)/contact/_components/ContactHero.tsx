"use client";

import { motion, useInView, useScroll, useTransform, Variants } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const ContactHero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Clip-path animation variants
  const clipReveal: Variants = {
    hidden: { clipPath: "inset(0 100% 0 0)" },
    visible: {
      clipPath: "inset(0 0% 0 0)",
      transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[50vh] overflow-hidden bg-[#1a3c1a]"
    >
      {/* Parallax Background Layer */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="https://i.ibb.co.com/xSYDVQyF/Chat-GPT-Image-May-8-2026-06-10-10-AM.png"
          alt="Green leaf texture on white"
          fill
          className="object-cover object-center"
          priority
          unoptimized
        />
        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a3c1a]/40 via-[#1a3c1a]/20 to-[#1a3c1a]/80" />
      </motion.div>

      {/* Content Layer */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center"
      >
        {/* 
          OPTION 1: Background-clip text 
          The text is filled with the live background image
        */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={clipReveal}
          className="overflow-hidden"
        >
          <h1
            className="text-[12vw] md:text-[10vw] lg:text-[7vw] font-black leading-none px-2 tracking-tighter uppercase
                       bg-[url('https://i.ibb.co.com/xSYDVQyF/Chat-GPT-Image-May-8-2026-06-10-10-AM.png')] 
                       bg-cover bg-center bg-fixed bg-clip-text text-transparent
                       drop-shadow-2xl"
            style={{
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Contact Us
          </h1>
        </motion.div>

        {/* 
          OPTION 2: Mask Image (alternative - uncomment to use instead)
          Creates a textured/grunge mask effect on solid color text
        */}
        {/* <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-black leading-none tracking-tighter uppercase text-white"
          style={{
            maskImage: "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJnoiPjxmZVR1cmJ1bGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIwLjY1IiBudW1PY3RhdmVzPSIzIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2cpIiBvcGFjaXR5PSIwLjUiLz48L3N2Zz4=')",
            WebkitMaskImage: "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJnoiPjxmZVR1cmJ1bGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIwLjY1IiBudW1PY3RhdmVzPSIzIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2cpIiBvcGFjaXR5PSIwLjUiLz48L3N2Zz4=')",
            maskSize: "cover",
            WebkitMaskSize: "cover",
          }}
        >
          Contact Us
        </motion.h1> */}

        {/* Subtitle with staggered fade */}
        <motion.p
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mt-6 md:mt-8 max-w-xl text-lg md:text-xl text-white/80 font-light tracking-wide"
        >
          If you have any questions, please feel free to reach out to us.
          <br />
          <span className="text-white/50 text-sm md:text-base mt-2 block">
            We typically respond within 24 hours.
          </span>
        </motion.p>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 w-24 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />
      </motion.div>

      {/* Bottom vignette mask */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1a3c1a] to-transparent pointer-events-none" />
    </section>
  );
};

export default ContactHero;
