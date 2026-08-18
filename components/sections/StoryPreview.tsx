import React from "react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { FadeUp } from "../animation/FadeUp";

export const StoryPreview: React.FC = () => {
  return (
    <section className="w-full bg-white py-16 sm:py-24 border-b border-black/10">
      <Container>
        <div className="bg-[#FCC500] rounded-3xl p-8 sm:p-14 border border-black/10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col space-y-4">
              <FadeUp>
                <span className="text-xs font-bold tracking-widest uppercase text-black">
                  OUR STORY
                </span>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-black leading-none">
                  ROOTED IN KOLHAPUR.
                </h2>
              </FadeUp>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start space-y-6">
              <FadeUp delay={0.2}>
                <p className="text-base sm:text-lg font-medium text-black/90">
                  A short introduction to the journey of Khandoli Nitin&apos;s Canteen. From small beginnings at Hotel Chhaya to serving generations of food lovers across Kolhapur.
                </p>
              </FadeUp>
              <FadeUp delay={0.3}>
                <Button variant="black" showArrow href="/story">
                  DISCOVER OUR STORY
                </Button>
              </FadeUp>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
