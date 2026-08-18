import React from "react";
import Link from "next/link";
import { Container } from "../ui/Container";
import { NAVIGATION_ITEMS } from "@/data/navigation";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-black text-white border-t-4 border-[#FCC500] pt-16 pb-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-white/20">
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase leading-none text-[#FCC500]">
                KHANDOLI
              </span>
              <span className="block text-xs font-bold tracking-widest uppercase text-white/80 mt-1">
                Nitin&apos;s Canteen
              </span>
            </Link>
            <p className="text-sm font-medium text-white/70 max-w-sm">
              70 YEARS. ONE TASTE.
              <br />
              Bringing authentic Kolhapuri food culture and signature egg preparations to food lovers.
            </p>
          </div>

          {/* Quick Navigation Col */}
          <div className="md:col-span-4 flex flex-col space-y-3">
            <h3 className="text-xs font-bold tracking-widest uppercase text-[#FCC500] mb-2">
              QUICK NAVIGATION
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs font-medium uppercase tracking-wider">
              {NAVIGATION_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-white/80 hover:text-[#FCC500] transition-colors py-1"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact & Location Col */}
          <div className="md:col-span-3 flex flex-col space-y-3">
            <h3 className="text-xs font-bold tracking-widest uppercase text-[#FCC500] mb-2">
              CONTACT & ADDRESS
            </h3>
            <div className="text-xs font-medium text-white/80 space-y-2">
              <p>Udyamnagar, Kolhapur, Maharashtra</p>
              <p>Email: nitinscanteenkhandoli@gmail.com</p>
              <p>Phone: +91 70303 74555</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-medium text-white/50 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} Khandoli Nitin&apos;s Canteen. All rights reserved.</p>
          <p className="text-white/40">Kolhapur Food Culture Redesign</p>
        </div>
      </Container>
    </footer>
  );
};
