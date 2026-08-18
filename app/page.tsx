import React from "react";
import { Hero } from "@/components/sections/Hero";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { StoryPreview } from "@/components/sections/StoryPreview";
import { LocationPreview } from "@/components/sections/LocationPreview";
import { FranchiseCTA } from "@/components/sections/FranchiseCTA";

export default function HomePage() {
  return (
    <div className="w-full">
      <Hero />
      <ProductShowcase />
      <StoryPreview />
      <LocationPreview />
      <FranchiseCTA />
    </div>
  );
}
