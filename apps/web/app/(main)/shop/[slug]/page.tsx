import MemberReviewsSection from "./_components/member-reviews-section";
import { ProductDetails } from "./_components/product-details";

export default function ProductPage({ params }: { params: { slug: string } }) {
  return (
    <main>
      <ProductDetails slug={params.slug} />
      <MemberReviewsSection /> 
    </main>
  );
}