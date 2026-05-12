"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const avatars = [
  "https://i.pravatar.cc/100?img=1",
  "https://i.pravatar.cc/100?img=5",
  "https://i.pravatar.cc/100?img=8",
  "https://i.pravatar.cc/100?img=12",
];

/* ─── Glassmorphic Card ─── */
export function ScienceBackedCard() {
  return (
    <div className="relative w-full max-w-sm overflow-hidden rounded-[2rem] bg-[#1a3c1a]/30 backdrop-blur-xl border border-white/20 shadow-2xl p-8">
      {/* Inner glass highlight */}
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
      
      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:16px_16px] pointer-events-none" />

      {/* Glow behind */}
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#6b9b37]/30 rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="relative z-10">
        <h1 className="text-2xl font-semibold text-primary leading-tight mb-1">
          Science backed.
        </h1>
        <p className="text-xl font-medium text-white/80 mb-4 drop-shadow-sm">
          Better for you.
        </p>

        <p className="text-white/60 text-sm leading-relaxed mb-6">
          We combine probiotic and prebiotic strains to support your gut, your
          health, and your everyday.
        </p>

        <Link
          href="/shop"
          className="group w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-shadow-sm border border-white/20 text-white text-sm font-medium px-6 py-3 rounded-md transition-all duration-300 backdrop-blur-md mb-8"
        >
          Shop Now
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>

        <div className="flex items-center gap-3 bg-primary/20 rounded-md px-2 py-3">
          <div className="flex -space-x-2.5">
            {avatars.map((src, i) => (
              <div
                key={i}
                className="relative w-9 h-9 rounded-full border-2 border-white/20 overflow-hidden shadow-sm"
              >
                <Image
                  src={src}
                  alt={`Customer ${i + 1}`}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            ))}
          </div>
          <div>
            <p className="text-white font-bold text-base leading-none drop-shadow-sm">
              10K+
            </p>
            <p className="text-white/50 text-xs">Happy Customers</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ScienceBackedSection() {
  return (
    <section className="w-full py-20 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-[#1a3c1a] p-8 md:p-16 lg:p-20"
        >
          <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:20px_20px]" />
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#2d5a2d] rounded-full blur-3xl opacity-40" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#0f2a0f] rounded-full blur-3xl opacity-40" />

          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] tracking-tight mb-6">
              Science backed.
              <br />
              <span className="text-white/90">Better for you.</span>
            </h2>

            <p className="text-white/60 text-base md:text-lg leading-relaxed mb-10 max-w-md">
              We combine probiotic and prebiotic strains to support your gut,
              your health, and your everyday.
            </p>

            <Link
              href="/shop"
              className="group inline-flex items-center justify-center gap-2 bg-[#d4f291] hover:bg-[#5a8530] text-white font-medium text-sm md:text-base px-8 py-4 rounded-full transition-all duration-300 shadow-lg shadow-[#6b9b37]/25 hover:shadow-xl hover:shadow-[#6b9b37]/30 hover:-translate-y-0.5"
            >
              Shop Now
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {avatars.map((src, i) => (
                  <div
                    key={i}
                    className="relative w-10 h-10 rounded-full border-2 border-[#1a3c1a] overflow-hidden"
                  >
                    <Image
                      src={src}
                      alt={`Customer ${i + 1}`}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-white font-bold text-lg leading-none">10K+</p>
                <p className="text-white/50 text-sm">Happy Customers</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 w-72 h-96">
            <div className="relative w-full h-full opacity-80">
              <Image
                src="https://i.ibb.co/wNTXt5y1/Chat-GPT-Image-May-8-2026-06-03-03-AM.png"
                alt="Product"
                fill
                className="object-contain drop-shadow-2xl"
                unoptimized
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}