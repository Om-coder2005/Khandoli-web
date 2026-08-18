import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MenuList } from "@/components/menu/MenuList";
import { OUTLETS } from "@/data/outlets";
import { OUTLET_MENUS, DEFAULT_MENU_ITEMS } from "@/data/menus";
import { FadeUp } from "@/components/animation/FadeUp";

interface OutletPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return OUTLETS.map((outlet) => ({
    slug: outlet.slug,
  }));
}

export default async function OutletDetailPage({ params }: OutletPageProps) {
  const resolvedParams = await params;
  const outlet = OUTLETS.find((o) => o.slug === resolvedParams.slug);

  if (!outlet) {
    notFound();
  }

  const menuItems = OUTLET_MENUS[outlet.slug] || DEFAULT_MENU_ITEMS;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${outlet.name}, ${outlet.address}, Kolhapur`
  )}`;

  return (
    <div className="py-16 sm:py-24 bg-white min-h-screen">
      <Container>
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-black/10 pb-10 gap-6">
          <FadeUp>
            <span className="text-xs font-bold tracking-widest uppercase text-black/70">
              OUTLET / MENU
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-black mt-2">
              {outlet.name}
            </h1>
            <div className="mt-4 text-sm font-bold uppercase tracking-wider text-black space-y-1">
              <p>{outlet.address}</p>
              <p className="text-[#757575]">
                {outlet.hours} · {outlet.phone}
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <Button variant="black" showArrow href={directionsUrl}>
              GET DIRECTIONS
            </Button>
          </FadeUp>
        </div>

        {/* This Outlet's Menu Section */}
        <div className="py-12">
          <FadeUp>
            <span className="text-xs font-bold tracking-widest uppercase text-black/70">
              THIS OUTLET&apos;S MENU
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-black mt-2 mb-8">
              WHAT&apos;S AVAILABLE HERE.
            </h2>
          </FadeUp>

          {/* Yellow Outlet Bar */}
          <FadeUp delay={0.1}>
            <div className="w-full bg-[#FCC500] border border-black/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 shadow-sm">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-black">
                  OUTLET
                </span>
                <h3 className="text-2xl font-extrabold uppercase text-black">
                  {outlet.name}
                </h3>
              </div>
              <Link
                href="/locations"
                className="text-xs font-extrabold uppercase tracking-wider text-black border border-black/20 rounded-xl bg-white px-4 py-2 hover:bg-black hover:text-white transition-colors"
              >
                CHANGE OUTLET ↓
              </Link>
            </div>
          </FadeUp>

          {/* Menu Items List */}
          <FadeUp delay={0.2}>
            <MenuList items={menuItems} selectedCategory="ALL" />
          </FadeUp>

          {/* Back to Locations Button */}
          <div className="mt-12 pt-8 border-t border-black/10">
            <Button variant="yellow" href="/locations">
              ← ALL LOCATIONS
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
