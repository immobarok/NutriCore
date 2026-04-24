import Image from "next/image";
import { CapsuleDiagram } from "./capsule-diagram";
import { CountUp } from "./CountUp";

export function TechnologySection() {
  return (
    <section className="relative w-full min-h-[600px] md:min-h-[650px] overflow-hidden">
      <Image
        src="https://i.ibb.co.com/spbRXYv7/Chat-GPT-Image-Apr-24-2026-06-09-26-AM.png"
        alt="Microbiome bacteria background"
        fill
        className="object-cover"
        priority
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-gradient-to-br from-[#8a9a7a]/70 via-[#7a8a6a]/60 to-[#6a7a5a]/70 backdrop-blur-2xl border border-white/15 shadow-2xl">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 p-8 md:p-12 lg:p-20">
            
            {/* Left Content */}
            <div className="flex flex-col justify-center space-y-8">
              {/* Label */}
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/80">
                  VIACAP® TECHNOLOGY
                </span>
              </div>

              {/* Headline */}
              <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-medium text-white leading-[1.1] tracking-tight">
                Most probiotics don&apos;t survive digestion—DS-01® does.
              </h2>

              {/* Stat Card */}
              <div className="inline-flex items-center gap-5 md:gap-8 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-md px-6 py-5 w-fit">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded border border-white/40 text-[10px] font-bold text-white">
                      DS-01®
                    </span>
                    <span className="text-sm font-medium text-white">
                      Increases
                    </span>
                  </div>
                  <p className="text-sm font-medium text-white">
                    healthy bacteria°
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-white">
                  <svg
                    className="w-7 h-7"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" strokeLinecap="round" />
                  </svg>
                  <span className="text-3xl font-light tracking-tight">
                    <CountUp end={17} duration={1.2} />x
                  </span>
                </div>
              </div>

              {/* Footnote */}
              <p className="text-xs text-white/50">
                °Lactobacillus spp.
              </p>
            </div>

            {/* Right Content - Capsule Diagram */}
            <CapsuleDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}