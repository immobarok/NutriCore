import MemberReviewsSection from "./_components/member-reviews-section";
import { ProductDetails } from "./_components/product-details";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> | { slug: string } }) {
  const resolvedParams = await params;
  return (
    <main>
      <ProductDetails slug={resolvedParams?.slug} />
      <MemberReviewsSection /> 
    </main>
  );
}