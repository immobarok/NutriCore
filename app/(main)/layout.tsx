import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollOfferGate } from "@/components/shared/QuickModal";

export default function MainLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
      <>
        <Header />
        <ScrollOfferGate />
        {children}
        <Footer />
      </>
    );
}
