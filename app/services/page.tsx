import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OurServices from "@/components/OurServices";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Fashion trend and design solutions, fabric and garment sourcing, product development, international business development and exhibition representation by Moda Italia TDC.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <OurServices />
      </main>
      <Footer />
    </>
  );
}
