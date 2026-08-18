import React from "react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { FadeUp } from "../animation/FadeUp";

export const Hero: React.FC = () => {
  return (
    <section className="w-full bg-white pt-10 pb-16 sm:pb-24 border-b border-black/10 overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-6 flex flex-col items-start space-y-6">
            <FadeUp>
              <span className="text-xs font-bold tracking-widest uppercase text-black/70">
                NITIN&apos;S CANTEEN · KOLHAPUR
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-extrabold uppercase tracking-tight leading-[0.95] text-black">
                KHANDOLI
                <span className="block text-2xl sm:text-3xl md:text-4xl tracking-normal mt-1 text-black/80 font-bold">
                  NITIN&apos;S CANTEEN
                </span>
              </h1>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="pt-2 pb-2">
                <p className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight leading-tight text-black">
                  70 YEARS.
                  <br />
                  ONE TASTE.
                </p>
                <p className="text-base sm:text-lg font-medium text-[#757575] mt-3 max-w-md">
                  A familiar taste, carried forward.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div className="pt-2">
                <Button variant="black" showArrow href="/menu">
                  EXPLORE MENU
                </Button>
              </div>
            </FadeUp>
          </div>

          {/* Right Hero Image Frame */}
          <div className="lg:col-span-6">
            <FadeUp delay={0.2}>
              <div className="w-full aspect-[4/3] bg-[#F8F8F8] border border-black/10 rounded-3xl relative flex items-center justify-center p-8 text-center overflow-hidden shadow-sm">
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-20 h-20 bg-[#FCC500] border border-black/10 rounded-2xl flex items-center justify-center font-extrabold text-2xl shadow-sm">
                    🍳
                  </div>
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-black">
                    LARGE FOOD PHOTOGRAPH / CUTOUT PLATE
                  </span>
                  <span className="text-[11px] font-medium text-[#757575] max-w-xs">
                    Pending client photograph
                  </span>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </Container>
    </section>
  );
};
