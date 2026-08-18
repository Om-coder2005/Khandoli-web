import React from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { REVIEWS } from "@/data/reviews";
import { FadeUp } from "@/components/animation/FadeUp";

export default function ReviewsPage() {
  return (
    <div className="py-16 sm:py-24 bg-white min-h-screen">
      <Container>
        <FadeUp>
          <SectionHeading
            tag="CUSTOMER REVIEWS"
            title="WHAT PEOPLE SAY ABOUT KHANDOLI"
            subtitle="Real reviews from local guides and egg lovers across Kolhapur."
          />
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {REVIEWS.map((review, idx) => (
            <FadeUp key={review.id} delay={0.1 * idx}>
              <div className="p-8 border border-black/10 rounded-3xl bg-[#FCC500] flex flex-col justify-between space-y-6 shadow-sm">
                <blockquote className="text-xl sm:text-2xl font-extrabold uppercase leading-snug text-black">
                  “{review.quote}”
                </blockquote>
                <div className="border-t border-black/20 pt-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-extrabold uppercase text-black">
                      {review.author}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-black/70">
                      {review.role} · {review.outletMention}
                    </p>
                  </div>
                  <span className="text-2xl font-black">★</span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </Container>
    </div>
  );
}
