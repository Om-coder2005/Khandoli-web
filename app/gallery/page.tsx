import React from "react";
import { Container } from "@/components/ui/Container";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { FadeUp } from "@/components/animation/FadeUp";

export default function GalleryPage() {
  return (
    <div className="py-16 sm:py-24 bg-white min-h-screen">
      <Container>
        <div className="mb-12 max-w-3xl">
          <FadeUp>
            <span className="text-xs font-bold tracking-widest uppercase text-black/70">
              GALLERY
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-black leading-none mt-2">
              A TASTE OF KHANDOLI.
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-base sm:text-lg font-medium text-[#757575] mt-3">
              Food, people, places and the details that make the brand familiar.
            </p>
          </FadeUp>
        </div>

        <GalleryGrid />
      </Container>
    </div>
  );
}
