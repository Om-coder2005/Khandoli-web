import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "../ui/Container";
import { FadeUp } from "../animation/FadeUp";

export const LocationPreview: React.FC = () => {
  return (
    <section className="w-full bg-white py-16 sm:py-20 border-b border-black/10">
      <Container>
        <div className="flex flex-col space-y-4">
          <FadeUp>
            <span className="text-xs font-bold tracking-widest uppercase text-black/70">
              FIND YOUR KHANDOLI
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <Link
              href="/locations"
              className="group inline-flex items-center space-x-4 text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-black hover:text-[#FCC500] transition-colors"
            >
              <span>Multiple outlets. One familiar taste.</span>
              <ArrowRight className="w-8 h-8 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:translate-x-3 text-black group-hover:text-[#FCC500]" />
            </Link>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
};
