import React from "react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { FadeUp } from "../animation/FadeUp";

export const FranchiseCTA: React.FC = () => {
  return (
    <section className="w-full bg-white py-16 sm:py-24 border-b border-black/10">
      <Container>
        <div className="bg-[#FCC500] rounded-3xl p-8 sm:p-14 border border-black/10 shadow-sm">
          <div className="flex flex-col items-start space-y-6 max-w-3xl">
            <FadeUp>
              <span className="text-xs font-bold tracking-widest uppercase text-black">
                FRANCHISE OPPORTUNITY
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-black leading-none">
                BRING KHANDOLI TO YOUR CITY.
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="text-base sm:text-lg font-medium text-black/90">
                Join a growing restaurant brand rooted in a familiar taste and recognizable identity. Explore franchise partnerships today.
              </p>
            </FadeUp>
            <FadeUp delay={0.3}>
              <Button variant="black" showArrow href="/franchise">
                FRANCHISE ENQUIRY
              </Button>
            </FadeUp>
          </div>
        </div>
      </Container>
    </section>
  );
};
