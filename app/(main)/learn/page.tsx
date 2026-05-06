import { FeaturedStories } from "./_components/featured-stories";
import { CategoryShowcase } from "./_components/category-showcase";
import { VideoLibrary } from "./_components/video-library";
import { ArticleGrid } from "./_components/article-grid";
import { TrendingTopics } from "./_components/trending-topics";
import { LearnNewsletter } from "./_components/learn-newsletter";
import { LearnHero } from "./_components/learn-hero";

export const metadata = {
  title: "Learn — Seed Health",
  description: "Science-backed reads on microbiome health, nutrition, and wellness.",
};

export default function LearnPage() {
  return (
    <main className="min-h-screen bg-[#fafaf8]">
      <LearnHero />
      <FeaturedStories />
      <CategoryShowcase />
      <VideoLibrary />
      <ArticleGrid />
      <TrendingTopics />
      <LearnNewsletter />
    </main>
  );
}