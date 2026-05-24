"use client";

import FAQSection from "@/components/ui/landing/faqSection";
import FeaturePreview from "@/components/ui/landing/featurePreview";
import HeroSection from "@/components/ui/landing/heroSection";
import HowItWorks from "@/components/ui/landing/howItWorks";
import TransformationPreview from "@/components/ui/landing/transformationPreview";


export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturePreview />
      <HowItWorks />
      <TransformationPreview />
      <FAQSection />
    </>
  );
}

