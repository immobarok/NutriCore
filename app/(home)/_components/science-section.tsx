import { ScienceContent } from "./science-content";

export function ScienceSection() {
  return (
    <section className="w-full bg-[#fafaf8] py-20 md:py-28 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-0">
        <ScienceContent />
      </div>
    </section>
  );
}