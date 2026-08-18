import React from "react";
import { Container } from "@/components/ui/Container";
import { FranchiseForm } from "@/components/franchise/FranchiseForm";
import { Button } from "@/components/ui/Button";
import { FadeUp } from "@/components/animation/FadeUp";

export default function FranchisePage() {
  return (
    <div className="py-16 sm:py-24 bg-white min-h-screen">
      <Container>
        {/* Page Header */}
        <div className="mb-12 max-w-4xl">
          <FadeUp>
            <span className="text-xs font-bold tracking-widest uppercase text-black/70">
              FRANCHISE WITH KHANDOLI
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-black leading-none mt-2">
              BRING KHANDOLI TO YOUR CITY.
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-base sm:text-lg font-medium text-[#757575] mt-3">
              Join a growing restaurant brand rooted in a familiar taste and a recognizable identity.
            </p>
          </FadeUp>
        </div>

        {/* Feature Highlights Bar */}
        <FadeUp delay={0.2}>
          <div className="w-full bg-[#FCC500] border border-black/10 rounded-3xl p-6 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-black font-extrabold uppercase tracking-tight text-sm sm:text-base mb-16 shadow-sm">
            <div>
              <p className="text-xs font-bold tracking-widest opacity-70">01</p>
              <p className="mt-1">ESTABLISHED BRAND</p>
            </div>
            <div>
              <p className="text-xs font-bold tracking-widest opacity-70">02</p>
              <p className="mt-1">CONSISTENT MENU</p>
            </div>
            <div>
              <p className="text-xs font-bold tracking-widest opacity-70">03</p>
              <p className="mt-1">MULTIPLE OUTLETS</p>
            </div>
            <div>
              <p className="text-xs font-bold tracking-widest opacity-70">04</p>
              <p className="mt-1">LOCAL SUPPORT</p>
            </div>
          </div>
        </FadeUp>

        {/* Main Grid: Form & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          <div className="lg:col-span-6 space-y-6">
            <FadeUp>
              <span className="text-xs font-bold tracking-widest uppercase text-black/70">
                FRANCHISE ENQUIRY
              </span>
              <h2 className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-black leading-none mt-2">
                TELL US A LITTLE ABOUT YOUR PLAN.
              </h2>
              <p className="text-base font-medium text-[#757575] mt-4">
                Start with the essentials. The team can follow up for additional details.
              </p>
              <p className="text-xs font-bold uppercase tracking-wider text-black/60 pt-4 border-t border-black/20">
                Your enquiry is for franchise discussion only. Connect submission handling separately.
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-6">
            <FadeUp delay={0.2}>
              <FranchiseForm />
            </FadeUp>
          </div>
        </div>

        {/* What Happens Next Section */}
        <div className="pt-12 border-t border-black/20 mb-16">
          <FadeUp>
            <span className="text-xs font-bold tracking-widest uppercase text-black/70 mb-4 block">
              WHAT HAPPENS NEXT
            </span>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-6">
            {[
              { num: "01", title: "ENQUIRY", desc: "We receive your details." },
              { num: "02", title: "DISCUSSION", desc: "The team follows up." },
              { num: "03", title: "EVALUATION", desc: "Location and fit are reviewed." },
              { num: "04", title: "NEXT STEPS", desc: "Further information is shared." },
            ].map((step, idx) => (
              <FadeUp key={step.num} delay={0.1 * idx}>
                <div className="p-6 border border-black/10 rounded-2xl bg-white shadow-sm">
                  <span className="text-xs font-mono font-bold text-black/50">
                    {step.num}
                  </span>
                  <h3 className="text-lg font-extrabold uppercase text-black mt-2">
                    {step.title}
                  </h3>
                  <p className="text-xs font-medium text-[#757575] mt-1">
                    {step.desc}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Bottom Banner */}
        <FadeUp delay={0.3}>
          <div className="w-full bg-[#FCC500] border border-black/10 rounded-3xl p-8 sm:p-12 space-y-4 shadow-sm">
            <span className="text-xs font-bold tracking-widest uppercase text-black">
              READY TO START A CONVERSATION?
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-black leading-none">
              LET&apos;S TALK.
            </h2>
            <p className="text-base font-medium text-black/90 max-w-xl">
              A simple, direct path from interest to enquiry — without turning the website into a CRM.
            </p>
            <div className="pt-2">
              <Button variant="black" showArrow href="#top">
                START ENQUIRY
              </Button>
            </div>
          </div>
        </FadeUp>
      </Container>
    </div>
  );
}
