"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { LocationMap } from "@/components/locations/LocationMap";
import { OutletList } from "@/components/locations/OutletList";
import { OUTLETS, Outlet } from "@/data/outlets";
import { FadeUp } from "@/components/animation/FadeUp";

export default function LocationsPage() {
  const [selectedOutlet, setSelectedOutlet] = useState<Outlet>(OUTLETS[0]);

  return (
    <div className="py-16 sm:py-24 bg-white min-h-screen">
      <Container>
        {/* Header matching Figma 03B */}
        <div className="mb-12">
          <FadeUp>
            <span className="text-xs font-bold tracking-widest uppercase text-black/70">
              FIND YOUR KHANDOLI
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-black leading-none mt-2">
              ONE CITY.
              <br />
              MULTIPLE OUTLETS.
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-base sm:text-lg font-medium text-[#757575] mt-3">
              Find an outlet near you and see its menu.
            </p>
          </FadeUp>
        </div>

        {/* Responsive Grid matching Figma 03B */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Outlet List */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <FadeUp delay={0.2}>
              <OutletList
                outlets={OUTLETS}
                selectedOutletId={selectedOutlet.id}
                onSelectOutlet={(o) => setSelectedOutlet(o)}
              />
            </FadeUp>
          </div>

          {/* Right Interactive Map */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <FadeUp delay={0.3}>
              <LocationMap
                outlets={OUTLETS}
                selectedOutletId={selectedOutlet.id}
                onSelectOutlet={(o) => setSelectedOutlet(o)}
              />
            </FadeUp>
          </div>
        </div>
      </Container>
    </div>
  );
}
