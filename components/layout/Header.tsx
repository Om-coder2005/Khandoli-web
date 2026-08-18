"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { NAVIGATION_ITEMS } from "@/data/navigation";
import { MobileMenu } from "./MobileMenu";
import { Container } from "../ui/Container";

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-black/10">
      <Container className="flex items-center justify-between h-20 sm:h-24">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex flex-col items-start focus:outline-none group"
          aria-label="Khandoli Nitin's Canteen Home"
        >
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight uppercase leading-none text-black group-hover:text-[#FCC500] transition-colors">
            KHANDOLI
          </span>
          <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-[#757575] mt-0.5">
            Nitin&apos;s Canteen
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs xl:text-sm font-medium tracking-wider uppercase transition-all py-1 relative ${
                  isActive
                    ? "font-bold text-black"
                    : "text-black/80 hover:text-black"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#FCC500]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden p-2.5 bg-[#FCC500] text-black border border-black/10 rounded-xl font-bold uppercase text-xs flex items-center space-x-2 hover:bg-black hover:text-[#FCC500] transition-colors focus:outline-none focus:ring-2 focus:ring-black shadow-sm"
          aria-label="Open Navigation Menu"
        >
          <Menu className="w-5 h-5" />
          <span className="font-bold tracking-wider">MENU</span>
        </button>
      </Container>

      {/* Mobile Menu Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </header>
  );
};
