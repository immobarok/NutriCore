import { Story } from "../types/story";
import { StoriesCarousel } from "./stories-carousel";

const stories: Story[] = [
  {
    id: "1",
    type: "image",
    src: "https://i.ibb.co.com/27JK2Lbt/dm-g-02-1000x.webp",
    alt: "Person holding green capsules in palm",
    aspect: "portrait",
  },
  {
    id: "2",
    type: "video",
    src: "https://i.ibb.co.com/35zjRBps/npd-am-c2391a6819effb5bc5dd96153dd97f37ef171204.webp",
    alt: "Scientist speaking about microbiome research",
    aspect: "portrait",
  },
  {
    id: "3",
    type: "image",
    src: "https://i.ibb.co.com/QjPJgHvC/484bcfe52cad8fa63d1c023a5b15bcdd938d195a-1.webp",
    alt: "Seed products on bathroom shelf",
    aspect: "landscape",
  },
  {
    id: "4",
    type: "quote",
    quote: "Pushing the boundaries on what microbial metabolisms and pathways are capable of is where their interests and their passions lie.",
    attribution: "FAST COMPANY",
    aspect: "square",
  },
  {
    id: "5",
    type: "image",
    src: "https://i.ibb.co.com/6RFG78NC/dm-g-05-1000x.webp",
    alt: "Hands holding DS-01 Daily Synbiotic jar",
    aspect: "portrait",
  },
  {
    id: "6",
    type: "image",
    src: "https://i.ibb.co.com/M5c3rBFY/dm-g-04-1000x.webp",
    alt: "Person wearing Seed cap",
    aspect: "portrait",
  },
  {
    id: "7",
    type: "quote",
    quote: "Seed Health is pioneering applications of probiotics for human and planetary health.",
    attribution: "Forbes",
    aspect: "square",
  },
  {
    id: "8",
    type: "image",
    src: "https://i.ibb.co.com/Z60K3pXv/5c30859afe8c5e93f33ff5afad0bca175fa37ca5.webp",
    alt: "Microscopic bacteria view",
    aspect: "circle",
  },
];

export function StoriesSection() {
  return (
    <section className="w-full bg-[#fafaf8]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-0">
        <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-medium text-[#1a3c1a] leading-[1.05] tracking-tight max-w-lg">
          Stories from scientists, innovators, and members like you.
        </h2>
      </div>
      <StoriesCarousel stories={stories} />
    </section>
  );
}