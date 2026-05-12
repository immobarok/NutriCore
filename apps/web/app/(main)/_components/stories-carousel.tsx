"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { StoryCard } from "./story-card";
import { Story } from "../types/story";

interface StoriesCarouselProps {
  stories: Story[];
}

export function StoriesCarousel({ stories }: StoriesCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // As user scrolls down, carousel moves from right (0%) to left (-50%)
  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-55%"]);

  return (
    <div ref={containerRef} className="relative h-[180vh] md:h-[200vh]">
      <div className="sticky top-0 h-[78vh] flex items-center overflow-hidden">
        <motion.div
          style={{ x }}
          className="flex gap-4 md:gap-5 pl-4 md:pl-8 will-change-transform"
        >
          {stories.map((story, index) => (
            <StoryCard key={story.id} story={story} index={index} />
          ))}
          
          {/* Duplicate first few for seamless feel */}
          {stories.slice(0, 4).map((story, index) => (
            <StoryCard 
              key={`dup-${story.id}`} 
              story={story} 
              index={index + stories.length} 
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}