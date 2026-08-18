import React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeUp } from "@/components/animation/FadeUp";

export default function ContactPage() {
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Udyamnagar, Kolhapur, Maharashtra"
  )}`;

  return (
    <div className="w-full bg-[#FCC500] py-16 sm:py-24 min-h-screen">
      <Container>
        {/* Contact Header */}
        <div className="max-w-3xl mb-12">
          <FadeUp>
            <span className="text-xs font-bold tracking-widest uppercase text-black">
              CONTACT
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-black leading-none mt-2">
              COME SAY HELLO.
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-base sm:text-lg font-medium text-black/90 mt-4">
              Questions, feedback, collaborations or simply looking for your nearest Khandoli.
            </p>
          </FadeUp>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Left Contact Card */}
          <div className="lg:col-span-6">
            <FadeUp delay={0.2}>
              <div className="h-full bg-white border border-black/10 rounded-3xl p-8 sm:p-12 space-y-6 flex flex-col justify-between shadow-sm">
                <div className="space-y-6">
                  <span className="text-xs font-bold tracking-widest uppercase text-black/60 border-b border-black/20 pb-2 block">
                    GET IN TOUCH
                  </span>

                  <div className="space-y-4 text-black">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#757575]">
                        PHONE / CLIENT TO PROVIDE
                      </p>
                      <p className="text-xl font-extrabold uppercase">+91 70303 74555</p>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#757575]">
                        EMAIL / CLIENT TO PROVIDE
                      </p>
                      <p className="text-xl font-extrabold uppercase">
                        nitinscanteenkhandoli@gmail.com
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#757575]">
                        ADDRESS / HEAD OFFICE
                      </p>
                      <p className="text-xl font-extrabold uppercase">
                        Udyamnagar, Kolhapur, Maharashtra
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#757575]">
                        OPENING HOURS / CLIENT TO PROVIDE
                      </p>
                      <p className="text-base font-bold uppercase">
                        08:00 AM – 10:30 PM (Everyday)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <Button variant="black" showArrow href={directionsUrl}>
                    GET DIRECTIONS
                  </Button>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right Brand Photograph Block */}
          <div className="lg:col-span-6">
            <FadeUp delay={0.3}>
              <div className="h-full min-h-[350px] bg-white border border-black/10 rounded-3xl p-8 flex items-center justify-center text-center shadow-sm">
                <span className="text-sm font-bold uppercase tracking-widest text-black">
                  BRAND / OUTLET PHOTOGRAPH
                </span>
              </div>
            </FadeUp>
          </div>
        </div>

        {/* Bottom Banner */}
        <FadeUp delay={0.4}>
          <div className="bg-white border border-black/10 rounded-3xl p-8 sm:p-12 space-y-4 shadow-sm">
            <span className="text-xs font-bold tracking-widest uppercase text-black/70">
              LOOKING TO PARTNER WITH US?
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-black leading-none">
              START A KHANDOLI FRANCHISE.
            </h2>
            <div className="pt-2">
              <Button variant="black" showArrow href="/franchise">
                FRANCHISE ENQUIRY
              </Button>
            </div>
          </div>
        </FadeUp>
      </Container>
    </div>
  );
}
