import MemberReviewsSection from "./_components/member-reviews-section";
import { ProductDetails } from "./_components/product-details";

export default function ProductPage() {
  return (
    <main>
      <ProductDetails />
      <MemberReviewsSection /> 
    </main>
  );
}