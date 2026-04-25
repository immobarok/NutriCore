import { LearnHero } from "./_components/learn-hero";
import { FeaturedArticle } from "./_components/featured-article";
import { ArticleTabs } from "./_components/article-tabs";
import { TopicsCloud } from "./_components/topics-cloud";
import { LearnCta } from "./_components/learn-cta";

export const metadata = {
  title: "Learn — Seed Health",
  description: "Science-backed reads on microbiome health, nutrition, and whole body wellness.",
};

export default function LearnPage() {
  return (
    <main className="min-h-screen bg-[#fafaf8]">
      <LearnHero />
      <FeaturedArticle />
      <ArticleTabs />
      <TopicsCloud />
      <LearnCta />
    </main>
  );
}