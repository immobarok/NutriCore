"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Play, Clock } from "lucide-react";

const videos = [
  {
    id: 1,
    thumbnail: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=450&fit=crop",
    title: "How DS-01® Works Inside Your Body",
    duration: "4:32",
    views: "128K",
  },
  {
    id: 2,
    thumbnail: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&h=450&fit=crop",
    title: "The Science of Synbiotics Explained",
    duration: "6:15",
    views: "89K",
  },
  {
    id: 3,
    thumbnail: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=450&fit=crop",
    title: "Meet Your Microbiome: A Visual Guide",
    duration: "8:45",
    views: "245K",
  },
];

export function VideoLibrary() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section ref={ref} className="py-20 md:py-28">
      <div className="container mx-auto px-6 sm:px-8 lg:px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-12"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1a3c1a]/40 mb-3 block">
            Watch
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1a3c1a] tracking-tight">
            Video Library
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredId(video.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Thumbnail */}
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-[#e8ebe3]">
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="33vw"
                  unoptimized
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: hoveredId === video.id ? 1.1 : 1,
                    }}
                    className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20"
                  >
                    <Play className="w-6 h-6 fill-white text-white ml-1" />
                  </motion.div>
                </div>

                {/* Duration badge */}
                <div className="absolute bottom-3 right-3 px-2 py-1 rounded-md bg-black/40 backdrop-blur-sm text-white text-[11px] font-medium">
                  {video.duration}
                </div>
              </div>

              {/* Info */}
              <h3 className="text-base font-semibold text-[#1a3c1a] group-hover:text-[#1a3c1a]/80 transition-colors mb-1">
                {video.title}
              </h3>
              <div className="flex items-center gap-3 text-xs text-[#1a3c1a]/40">
                <span>{video.views} views</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}