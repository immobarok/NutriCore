"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const timelineData = [
  {
    id: "7-days",
    badge: "7 Days",
    title: "Reduces Bloating + Gas†",
    points: [
      "Reduces rumbling in the gut",
      "Alleviates excess gas",
      "Lessens disruption from bloating**",
    ],
  },
  {
    id: "2-weeks",
    badge: "2 Weeks",
    title: "Supports Healthy Regularity*†",
    points: [
      "Improves stool quality",
      "Reduces occasional constipation",
      "Makes pooping easier",
    ],
  },
  {
    id: "4-weeks",
    badge: "4 Weeks",
    title: "Smoothes Skin Aging*†",
    points: [
      "Supports skin appearance",
      "Reduces fine lines",
      "Reduces wrinkles",
    ],
  },
  {
    id: "3-months",
    badge: "3 Months",
    title: "6 Weeks + Whole Body Health*",
    points: [
      "Promotes overall digestive quality of life",
      "Supports immune system balance††",
      "Increases micronutrient synthesis††",
    ],
  },
];

export default function DS01BenefitsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollStageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let frameId = 0;

    const updateActiveWeek = () => {
      cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        const stage = scrollStageRef.current;
        if (!stage) return;

        const rect = stage.getBoundingClientRect();
        const readingLine = window.innerHeight * 0.42;
        const scrollableDistance = Math.max(
          1,
          rect.height - window.innerHeight * 0.72,
        );
        const rawProgress = (readingLine - rect.top) / scrollableDistance;
        const progress = Math.max(0, Math.min(0.999, rawProgress));
        const nextIndex = Math.floor(progress * timelineData.length);

        setActiveIndex((currentIndex) =>
          currentIndex === nextIndex ? currentIndex : nextIndex,
        );
      });
    };

    updateActiveWeek();
    window.addEventListener("scroll", updateActiveWeek, { passive: true });
    window.addEventListener("resize", updateActiveWeek);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateActiveWeek);
      window.removeEventListener("resize", updateActiveWeek);
    };
  }, []);

  return (
    <section className="w-full bg-[#f4f4ef] py-16 md:py-24 rounded-3xl">
      <div className="mx-auto container px-4 md:px-8">
        <div className="mb-14 text-center">
          <h2 className="mb-3 text-3xl font-normal text-[#1a2e1a] md:text-4xl lg:text-[2.6rem]">
            The DS-01<sup className="text-lg">®</sup> difference:
            <br />
            Benefits that build over time
          </h2>
          <p className="mb-4 text-sm text-[#1a2e1a]/70">
            Results you can feel in as little as 7 days.*
          </p>
          <button className="group inline-flex items-center gap-1 text-sm font-medium text-[#1a2e1a] underline underline-offset-4 transition-opacity hover:opacity-70">
            See Clinical Evidence
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <div ref={scrollStageRef} className="relative lg:min-h-[185vh]">
          <div className="grid grid-cols-1 gap-10 lg:sticky lg:top-28 lg:grid-cols-2 lg:gap-16">
            <div className="relative pl-6">
              <div className="absolute left-1.5 top-3 bottom-20 w-px bg-[#1a2e1a]/15" />

              <div className="space-y-8">
                {timelineData.map((item, index) => {
                  const isActive = index === activeIndex;
                  const isPast = index < activeIndex;

                  return (
                    <div
                      key={item.id}
                      className={cn(
                        "relative transition-opacity duration-700 ease-out",
                        isActive || isPast ? "opacity-100" : "opacity-55",
                      )}
                      aria-current={isActive ? "step" : undefined}
                    >
                    {/* Dot on timeline */}
                    <div
                      className={cn(
                        "absolute -left-6 top-1.5 h-3 w-3 rounded-full border-2 transition-all duration-700 ease-out",
                        isActive
                          ? "scale-125 border-[#1a2e1a] bg-[#1a2e1a]"
                          : isPast
                            ? "border-[#1a2e1a] bg-[#1a2e1a]"
                            : "border-[#1a2e1a]/20 bg-transparent",
                      )}
                    />

                    {/* Badge */}
                    <span
                      className={cn(
                        "mb-2 inline-block rounded-full px-3 py-0.5 text-xs font-semibold transition-all duration-700 ease-out",
                        isActive
                          ? "bg-[#1a2e1a] text-white"
                          : "bg-[#1a2e1a]/10 text-[#1a2e1a]/50",
                      )}
                    >
                      {item.badge}
                    </span>

                    {/* Title */}
                    <h3
                      className={cn(
                        "mb-2 text-base font-semibold transition-colors duration-700 ease-out",
                        isActive ? "text-[#1a2e1a]" : "text-[#1a2e1a]/30",
                      )}
                    >
                      {item.title}
                    </h3>

                    {/* Bullet points */}
                    <ul
                      className={cn(
                        "space-y-1.5 overflow-hidden pl-4 transition-[max-height,opacity,transform] duration-700 ease-out",
                        isActive
                          ? "max-h-32 translate-y-0 opacity-100"
                          : "pointer-events-none max-h-0 -translate-y-1 opacity-0",
                      )}
                    >
                      {item.points.map((point, i) => (
                        <li
                          key={i}
                          className="relative text-sm text-[#1a2e1a]/80 before:absolute before:-left-3.5 before:top-2 before:h-1 before:w-1 before:rounded-full before:bg-[#1a2e1a]/60"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                    </div>
                  );
                })}
              </div>

            {/* ── How to Use ── */}
            <div className="mt-10 flex items-start gap-4 rounded-2xl bg-[#eaeae5] p-5">
              {/* Placeholder: Capsule icon image */}
              <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-[#1a2e1a]/10">
                <Image
                  src="https://i.ibb.co.com/TxVxMJBC/ds-how-to-use-500x.webp"
                  alt="Capsules"
                  width={120}
                  height={120}
                  className="object-cover p-2"
                />
              </div>
              <div>
                <h4 className="mb-1 text-sm font-semibold text-[#1a2e1a]">
                  How to Use:
                </h4>
                <p className="text-sm text-[#1a2e1a]/70">
                  Take 2 capsules daily, with or without food, day or night.
                </p>
              </div>
            </div>
          </div>

          {/* ── Right: Media Stack ── */}
          <div className="flex flex-col gap-5">
            {/* Main Video / Image Card */}
            <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-[#d4d4cf]">
              {/* Placeholder: Main video/image */}
              <Image
                src="https://i.ibb.co.com/Fd3TXbk/amisha-bhatnagar-Vurksth-Rt-WQ-unsplash.jpg"
                alt="Testimonial video"
                fill
                className="object-cover"
              />

              {/* Overlay caption */}
              <div className="absolute bottom-5 left-5 right-5">
                <div className="rounded-xl bg-black/70 px-5 py-3 backdrop-blur-sm">
                  <p className="text-sm font-medium text-white">
                    Having a large number of healthy
                  </p>
                  <p className="text-sm font-medium text-white">
                    beneficial microbes
                  </p>
                </div>
              </div>

              {/* Video controls */}
              {/* <div className="absolute right-5 top-5 flex items-center gap-2">
                <button className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/60">
                  <Volume2 className="h-4 w-4" />
                </button>
                <button className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/60">
                  <Pause className="h-4 w-4" />
                </button>
              </div> */}

              {/* Diversity watermark */}
              <span className="absolute left-5 top-5 text-xs font-medium text-white/60">
                © Diversity
              </span>
            </div>

            {/* Bottom Images Row */}
            <div className="grid grid-cols-3 gap-4">
              {/* Large left image */}
              <div className="relative col-span-2 aspect-video overflow-hidden rounded-3xl bg-[#d4d4cf]">
                <Image
                  src="https://i.ibb.co.com/TxfBmDX4/sourajit-hazra-wsf-JDPVBx-Jw-unsplash.jpg"
                  alt="Green plants"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Circular right image */}
              <div className="relative aspect-square overflow-hidden rounded-full bg-[#d4d4cf]">
                <Image
                  src="https://i.ibb.co.com/TxVxMJBC/ds-how-to-use-500x.webp"
                  alt="Hand holding capsules"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
