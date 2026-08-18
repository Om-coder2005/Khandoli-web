import React from "react";
import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { STORY_SECTIONS } from "@/data/story";
import { FadeUp } from "@/components/animation/FadeUp";

export default function StoryPage() {
  const accordionData = STORY_SECTIONS.map((sec) => ({
    id: sec.id,
    title: sec.title,
    subtitle: sec.subtitle,
    content: sec.body,
  }));

  return (
    <div className="w-full bg-[#FCC500] py-16 sm:py-24 min-h-screen">
      <Container>
        {/* Story Header */}
        <div className="max-w-4xl mb-16">
          <FadeUp>
            <span className="text-xs font-bold tracking-widest uppercase text-black">
              OUR STORY
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-black leading-none mt-2">
              FROM KOLHAPUR.
              <br />
              WITH A STORY.
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-base sm:text-lg font-medium text-black/90 mt-4">
              The story page should feel like a visual archive: large statements, short text blocks and photographs rather than a dense article.
            </p>
          </FadeUp>
        </div>

        {/* Grid matching Figma design 07 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Archival Image Placeholders with rounded-3xl */}
          <div className="lg:col-span-6 space-y-8">
            <FadeUp delay={0.2}>
              <div className="w-full aspect-[4/3] bg-white border border-black/10 rounded-3xl p-8 flex items-center justify-center text-center shadow-sm">
                <span className="text-sm font-bold uppercase tracking-widest text-black">
                  HISTORIC / ARCHIVAL PHOTOGRAPH PLACEHOLDERS
                </span>
              </div>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div className="w-full aspect-video bg-white border border-black/10 rounded-3xl p-8 flex items-center justify-center text-center shadow-sm">
                <span className="text-sm font-bold uppercase tracking-widest text-black">
                  FOOD / PEOPLE / PLACE
                </span>
              </div>
            </FadeUp>
          </div>

          {/* Right Column: Accordion Story Sections */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-10 border border-black/10 rounded-3xl space-y-6 shadow-sm">
            <FadeUp delay={0.2}>
              <h2 className="text-2xl font-extrabold uppercase text-black border-b border-black/20 pb-4">
                A STORY THAT KEEPS MOVING.
              </h2>
            </FadeUp>
            <Accordion items={accordionData} />
          </div>
        </div>
      </Container>
    </div>
  );
}
