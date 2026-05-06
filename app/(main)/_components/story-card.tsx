"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Play, ExternalLink } from "lucide-react";
import { Story } from "../types/story";

interface StoryCardProps {
  story: Story;
  index: number;
}

const aspectClasses = {
  portrait: "aspect-[3/4] w-[260px] md:w-[320px]",
  landscape: "aspect-[4/3] w-[300px] md:w-[400px]",
  square: "aspect-square w-[260px] md:w-[320px]",
  circle: "aspect-square w-[180px] md:w-[240px] rounded-full",
};

export function StoryCard({ story, index }: StoryCardProps) {
  const isCircle = story.aspect === "circle";
  const isLandscape = story.aspect === "landscape";

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -15, scale: 1.05 }}
      whileTap={{ y: -15, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative flex-shrink-0 ${aspectClasses[story.aspect]} ${
        isCircle ? "" : isLandscape ? "rounded-[2rem]" : "rounded-3xl"
      } overflow-hidden bg-[#e8ebe3] group cursor-pointer`}
    >
      {/* Image or Video */}
      {(story.type === "image" || story.type === "video") && story.src && (
        <>
          <Image
            src={story.src}
            alt={story.alt || ""}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 300px, 400px"
            unoptimized
          />
          
          {/* Video play button overlay */}
          {story.type === "video" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                whileHover={{ scale: 1.15 }}
                transition={{ duration: 0.2 }}
                className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/10"
              >
                <Play className="h-5 w-5 fill-white text-white ml-0.5" />
              </motion.div>
            </div>
          )}

          {/* Subtle hover overlay */}
          <div className="absolute inset-0 bg-[#1a3c1a]/0 group-hover:bg-[#1a3c1a]/5 transition-colors duration-500" />
        </>
      )}

      {/* Quote Card */}
      {story.type === "quote" && (
        <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8 bg-[#1a3c1a] text-white">
          <div className="flex justify-end">
            <ExternalLink className="h-4 w-4 text-white/30" />
          </div>
          <div>
            <p className="text-[13px] md:text-sm leading-relaxed mb-6">
              &ldquo;{story.quote}&rdquo;
            </p>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
              {story.attribution}
            </p>
          </div>
        </div>
      )}
    </motion.div>
  );
}