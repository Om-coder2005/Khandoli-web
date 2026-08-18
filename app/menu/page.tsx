"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MenuSelector } from "@/components/menu/MenuSelector";
import { MenuList } from "@/components/menu/MenuList";
import { OUTLET_MENUS, CATEGORIES, DEFAULT_MENU_ITEMS } from "@/data/menus";
import { OUTLETS } from "@/data/outlets";
import { FadeUp } from "@/components/animation/FadeUp";

function MenuPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const outletParam = searchParams.get("outlet") || OUTLETS[0].slug;
  const [selectedOutletSlug, setSelectedOutletSlug] = useState(outletParam);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  useEffect(() => {
    if (outletParam) setSelectedOutletSlug(outletParam);
  }, [outletParam]);

  const handleSelectOutlet = (slug: string) => {
    setSelectedOutletSlug(slug);
    router.push(`/menu?outlet=${slug}`, { scroll: false });
  };

  const currentMenuItems =
    OUTLET_MENUS[selectedOutletSlug] || DEFAULT_MENU_ITEMS;

  return (
    <div className="py-16 sm:py-24 bg-white min-h-screen">
      <Container>
        {/* Header matching Figma 03A */}
        <div className="mb-12">
          <FadeUp>
            <span className="text-xs font-bold tracking-widest uppercase text-black/70">
              THE KHANDOLI MENU
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-black leading-none mt-2">
              EAT YOUR WAY.
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-base sm:text-lg font-medium text-[#757575] mt-3">
              Browse the menu, then choose the outlet you are visiting.
            </p>
          </FadeUp>
        </div>

        {/* Outlet Selector Bar matching Figma 03A */}
        <div className="mb-10">
          <FadeUp delay={0.2}>
            <MenuSelector
              selectedOutletSlug={selectedOutletSlug}
              onSelectOutlet={handleSelectOutlet}
            />
          </FadeUp>
        </div>

        {/* Category Tabs Bar */}
        <div className="mb-12 border-b border-black/10 pb-4 overflow-x-auto">
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-max">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider rounded-xl border border-black/15 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer ${
                    isActive
                      ? "bg-[#FCC500] text-black shadow-sm"
                      : "bg-[#F8F8F8] text-black/70 hover:bg-black hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Items List */}
        <FadeUp delay={0.4}>
          <SectionHeading
            tag="SIGNATURES"
            title="THE DISHES PEOPLE COME BACK FOR."
            className="mb-8"
          />
          <MenuList
            items={currentMenuItems}
            selectedCategory={selectedCategory}
          />
        </FadeUp>
      </Container>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center">
          <span className="text-xs font-bold uppercase tracking-widest">
            LOADING MENU...
          </span>
        </div>
      }
    >
      <MenuPageContent />
    </Suspense>
  );
}
