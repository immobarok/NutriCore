"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";

const thumbnails = [
  {
    src: "https://i.ibb.co.com/WN8dhcKn/1de23b9c19a1b7098203106cb8647453916e1416.webp",
    alt: "Hand holding DS-01 and DM-02 capsules",
  },
  {
    src: "https://i.ibb.co.com/kgm9qd8V/Frame-1739333320.webp",
    alt: "Daily Essentials Duo gift box packaging",
  },
  {
    src: "https://i.ibb.co.com/Ygc8rkZ/dm-g-03-500x.webp",
    alt: "DS-01 and DM-02 jars on wooden shelf with plant",
  },
];

const container:Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const item:Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function BundleGallery() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      className="grid grid-cols-3 gap-3 md:gap-4 mt-4 md:mt-5"
    >
      {thumbnails.map((thumb, index) => (
        <motion.div
          key={index}
          variants={item}
          whileHover={{ scale: 1.03, y: -4 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative aspect-square rounded-2xl overflow-hidden bg-[#e8e7e1] cursor-pointer"
        >
          <Image
            src={thumb.src}
            alt={thumb.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 33vw, 200px"
            unoptimized
          />
        </motion.div>
      ))}
    </motion.div>
  );
}