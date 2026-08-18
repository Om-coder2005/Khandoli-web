"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, MapPin } from "lucide-react";
import { OUTLETS, Outlet } from "@/data/outlets";

export interface MenuSelectorProps {
  selectedOutletSlug: string;
  onSelectOutlet: (slug: string) => void;
}

export const MenuSelector: React.FC<MenuSelectorProps> = ({
  selectedOutletSlug,
  onSelectOutlet,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentOutlet =
    OUTLETS.find((o) => o.slug === selectedOutletSlug) || OUTLETS[0];

  // Close on click outside & Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div
      ref={dropdownRef}
      className="relative w-full bg-[#FCC500] border border-black/10 p-6 sm:p-8 rounded-2xl shadow-sm"
    >
      <label className="block text-xs font-bold uppercase tracking-widest text-black mb-2">
        MENU FOR
      </label>

      {/* Custom Dropdown Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-black group py-1"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="text-xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-black truncate pr-4">
          {currentOutlet.name}
        </span>
        <div className="p-2 bg-black text-white rounded-xl group-hover:bg-white group-hover:text-black transition-colors duration-200 flex-shrink-0">
          <ChevronDown
            className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>

      {/* Subtitle Details */}
      <p className="mt-3 text-xs font-bold uppercase tracking-wider text-black/80 truncate flex items-center space-x-1.5">
        <MapPin className="w-3.5 h-3.5 inline-block text-black/70 flex-shrink-0" />
        <span>Selected: {currentOutlet.address} | Hours: {currentOutlet.hours}</span>
      </p>

      {/* Custom Dropdown Popover Menu */}
      {isOpen && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-[102%] z-40 bg-white border border-black/10 rounded-2xl p-3 shadow-2xl space-y-1.5 animate-in fade-in-50 zoom-in-95 duration-200 max-h-80 overflow-y-auto"
        >
          <div className="px-3 py-1.5 border-b border-black/10 text-[10px] font-bold uppercase tracking-widest text-[#757575]">
            SELECT KHANDOLI OUTLET
          </div>
          {OUTLETS.map((outlet: Outlet) => {
            const isSelected = outlet.slug === selectedOutletSlug;
            return (
              <button
                key={outlet.slug}
                type="button"
                onClick={() => {
                  onSelectOutlet(outlet.slug);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl font-extrabold uppercase tracking-tight text-sm sm:text-base text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-[#FCC500] text-black shadow-sm"
                    : "bg-white text-black hover:bg-black hover:text-white"
                }`}
                role="option"
                aria-selected={isSelected}
              >
                <div className="flex flex-col">
                  <span>{outlet.name}</span>
                  <span
                    className={`text-[11px] font-semibold lowercase tracking-normal mt-0.5 ${
                      isSelected ? "text-black/80" : "text-[#757575] group-hover:text-white/80"
                    }`}
                  >
                    {outlet.address}
                  </span>
                </div>
                {isSelected && <Check className="w-5 h-5 text-black flex-shrink-0 ml-2" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
