"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, ArrowRight } from "lucide-react";
import { NAVIGATION_ITEMS } from "@/data/navigation";

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();

  // Prevent scroll when open & handle Escape key
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#FCC500] text-black transition-opacity duration-300 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-black/10 bg-[#FCC500] sticky top-0 z-10">
        <Link
          href="/"
          onClick={onClose}
          className="flex flex-col items-start focus:outline-none"
        >
          <span className="text-2xl font-extrabold tracking-tight uppercase leading-none text-black">
            KHANDOLI
          </span>
          <span className="text-xs font-bold tracking-widest uppercase text-black/80">
            Nitin&apos;s Canteen
          </span>
        </Link>

        <button
          onClick={onClose}
          className="p-2 border border-black/20 rounded-xl bg-black text-white hover:bg-white hover:text-black transition-colors focus:outline-none focus:ring-2 focus:ring-black"
          aria-label="Close Navigation Menu"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-6 py-8 flex flex-col justify-between">
        <ul className="space-y-4">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={`group flex items-center justify-between text-2xl sm:text-3xl font-extrabold uppercase tracking-tight py-2 border-b border-black/10 transition-all ${
                    isActive
                      ? "text-black pl-2 border-black"
                      : "text-black/80 hover:text-black hover:pl-2"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight
                    className={`w-6 h-6 transition-transform ${
                      isActive
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Quick Footer info inside menu */}
        <div className="mt-12 pt-6 border-t border-black/10 text-xs font-bold tracking-wider uppercase flex flex-col space-y-2">
          <p className="text-black/80">70 Years. One Taste.</p>
          <p className="text-black/60">Udyamnagar, Kolhapur, Maharashtra</p>
        </div>
      </nav>
    </div>
  );
};
