import { AdvisoryBoard } from "./_components/advisory-board";
import { ClinicalData } from "./_components/clinical-data";
import { Microbiome101 } from "./_components/microbiome-101";
import { ResearchPublications } from "./_components/research-publications";
import { ScienceCta } from "./_components/science-cta";
import { ScienceFaq } from "./_components/science-faq";
import { ScienceHero } from "./_components/science-hero";
import { StrainLibrary } from "./_components/strain-library";


export const metadata = {
  title: "Science — Seed Health",
  description: "Clinically-studied probiotics backed by peer-reviewed research.",
};

export default function SciencePage() {
  return (
    <main className="min-h-screen bg-[#fafaf8]">
      <ScienceHero />
      <Microbiome101 />
      <AdvisoryBoard />
      <ClinicalData />
      <StrainLibrary />
      <ResearchPublications />
      <ScienceFaq />
      <ScienceCta />
    </main>
  );
}