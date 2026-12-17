import type { Metadata } from "next";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ServicesIndex from "@/components/ServicesIndex";
import PricingOverview from "@/components/PricingOverview";
import GallerySection from "@/components/GallerySection";
import Why from "@/components/Why";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import HolidayOfferPopup from "@/components/HolidayOfferPopup";

export const metadata: Metadata = {
  title: { absolute: "Mobile Auto Detailing in Myrtle Beach, SC | Dun-Rite" },
  description:
    "Mobile auto detailing at your home or office in Myrtle Beach, SC, plus in-studio ceramic coating, paint correction and paint protection from Dun-Rite.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <HolidayOfferPopup />
      <Hero />
      <About />
      <ServicesIndex />
      <PricingOverview />
      <GallerySection />
      <Why />
      <Testimonials />
      <CTA />
    </>
  );
}
