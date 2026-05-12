"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const scientists = [
  {
    id: 1,
    name: "Dr. Maria Fernandez",
    role: "Chief Scientific Officer",
    credentials: "Ph.D. Microbiology, MIT",
    focus: "Gut-Brain Axis",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=800&fit=crop&crop=face",
    color: "#d4f291",
  },
  {
    id: 2,
    name: "Dr. James Chen",
    role: "Clinical Advisor",
    credentials: "M.D., Ph.D. Stanford Medicine",
    focus: "Gastroenterology",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&h=800&fit=crop&crop=face",
    color: "#c8e6c9",
  },
  {
    id: 3,
    name: "Dr. Sarah Park",
    role: "Head of Strain Development",
    credentials: "Ph.D. Molecular Biology, Cambridge",
    focus: "Strain Sequencing",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&h=800&fit=crop&crop=face",
    color: "#a5d6a7",
  },
  {
    id: 4,
    name: "Dr. Raj Kumar",
    role: "Biostatistics Lead",
    credentials: "Ph.D. Biostatistics, Harvard",
    focus: "Trial Design",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=600&h=800&fit=crop&crop=face",
    color: "#81c784",
  },
  {
    id: 5,
    name: "Dr. Elena Laurent",
    role: "Regulatory Advisor",
    credentials: "Pharm.D., J.D. Georgetown",
    focus: "FDA Strategy",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=800&fit=crop&crop=face",
    color: "#d4f291",
  },
  {
    id: 6,
    name: "Dr. David Wu",
    role: "Computational Biology",
    credentials: "Ph.D. Bioinformatics, Berkeley",
    focus: "AI & Microbiome",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&h=800&fit=crop&crop=face",
    color: "#c8e6c9",
  },
  {
    id: 7,
    name: "Dr. Amara Thompson",
    role: "Pediatric Microbiome",
    credentials: "M.D. Pediatrics, Columbia",
    focus: "Early-Life Health",
    image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=600&h=800&fit=crop&crop=face",
    color: "#a5d6a7",
  },
  {
    id: 8,
    name: "Dr. Nikos Liakos",
    role: "Fermentation Scientist",
    credentials: "Ph.D. Food Science, Wageningen",
    focus: "Industrial Scale",
    image: "https://images.unsplash.com/photo-1612531386530-97286d74c2ea?w=600&h=800&fit=crop&crop=face",
    color: "#81c784",
  },
  {
    id: 9,
    name: "Dr. Hana Yamamoto",
    role: "Translational Research",
    credentials: "M.D., Ph.D. Tokyo University",
    focus: "Longevity Science",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=800&fit=crop&crop=face",
    color: "#d4f291",
  },
  {
    id: 10,
    name: "Dr. Carlos Bravo",
    role: "Safety & Toxicology",
    credentials: "Ph.D. Toxicology, ETH Zurich",
    focus: "Strain Safety",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=800&fit=crop&crop=face",
    color: "#c8e6c9",
  },
];

export function AdvisoryBoard() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const scrollTo = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const cardWidth = 320;
    const gap = 20;
    const scrollAmount = direction === "left" ? -(cardWidth + gap) : cardWidth + gap;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  // Update active index on scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handleScroll = () => {
      const cardWidth = 320 + 20;
      const index = Math.round(el.scrollLeft / cardWidth);
      setActiveIndex(Math.min(index, scientists.length - 1));
    };
    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let interval: NodeJS.Timeout;
    const start = () => {
      interval = setInterval(() => {
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 50) {
          el.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          scrollTo("right");
        }
      }, 5000);
    };
    start();
    const stop = () => clearInterval(interval);
    el.addEventListener("mouseenter", stop);
    el.addEventListener("mouseleave", start);
    return () => {
      clearInterval(interval);
      el.removeEventListener("mouseenter", stop);
      el.removeEventListener("mouseleave", start);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-[#fafaf8] py-24 md:py-32 overflow-hidden">
      {/* Header */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-14 md:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1a3c1a]/40 mb-4 block">
              Governance
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-semibold text-[#1a3c1a] leading-[1.05] tracking-tight">
              Scientific & Clinical<br />
              Advisory Boards
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollTo("left")}
              className="w-11 h-11 rounded-full border border-[#1a3c1a]/15 flex items-center justify-center text-[#1a3c1a] hover:bg-[#1a3c1a] hover:text-white hover:border-[#1a3c1a] transition-all duration-300"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollTo("right")}
              className="w-11 h-11 rounded-full border border-[#1a3c1a]/15 flex items-center justify-center text-[#1a3c1a] hover:bg-[#1a3c1a] hover:text-white hover:border-[#1a3c1a] transition-all duration-300"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Carousel */}
      <div className="relative">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[#fafaf8] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[#fafaf8] to-transparent z-10 pointer-events-none" />

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto px-4 sm:px-6 lg:px-8 pb-8 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {scientists.map((scientist, index) => (
            <motion.div
              key={scientist.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex-shrink-0 w-[280px] md:w-[300px] snap-start"
              onMouseEnter={() => setHoveredId(scientist.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="group relative">
                {/* Image Container with gradient border */}
                <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden bg-[#e8ebe3] mb-5">
                  {/* Gradient border overlay */}
                  <div
                    className="absolute inset-0 rounded-[2rem] p-[2px] z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${scientist.color}, transparent 60%)`,
                    }}
                  >
                    <div className="w-full h-full rounded-[calc(2rem-2px)] bg-transparent" />
                  </div>

                  {/* Image */}
                  <Image
                    src={scientist.image}
                    alt={scientist.name}
                    fill
                    className="object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                    sizes="300px"
                    unoptimized
                  />

                  {/* Hover overlay with credentials */}
                  <AnimatePresence>
                    {hoveredId === scientist.id && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-gradient-to-t from-[#1a3c1a]/90 via-[#1a3c1a]/20 to-transparent flex flex-col justify-end p-6"
                      >
                        <motion.p
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.1 }}
                          className="text-xs text-white/60 font-mono mb-2"
                        >
                          {scientist.credentials}
                        </motion.p>
                        <motion.p
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.15 }}
                          className="text-sm text-white/90 leading-relaxed"
                        >
                          Specializes in {scientist.focus.toLowerCase()} research with 15+ years in academic and clinical settings.
                        </motion.p>
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="mt-4"
                        >
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#d4f291]">
                            View Profile <ArrowUpRight className="w-3 h-3" />
                          </span>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Index number */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="text-[10px] font-mono text-white/60 bg-black/20 backdrop-blur-md px-2 py-1 rounded-full">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* Text Info */}
                <div className="px-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: scientist.color }}
                    />
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#1a3c1a]/40">
                      {scientist.focus}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#1a3c1a] mb-0.5 group-hover:text-[#1a3c1a]/80 transition-colors">
                    {scientist.name}
                  </h3>
                  <p className="text-sm text-[#1a3c1a]/50">
                    {scientist.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 h-[2px] bg-[#1a3c1a]/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#1a3c1a] rounded-full"
              animate={{
                width: `${((activeIndex + 1) / scientists.length) * 100}%`,
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <span className="text-[11px] font-mono text-[#1a3c1a]/40 tabular-nums">
            {String(activeIndex + 1).padStart(2, "0")} / {String(scientists.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}