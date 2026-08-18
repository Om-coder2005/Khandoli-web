"use client";

import React, { useState } from "react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/gallery";
import { Lightbox } from "./Lightbox";
import { FadeUp } from "../animation/FadeUp";
import { BentoLiquidTile } from "./BentoLiquidTile";

export const GalleryGrid: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  // Bento layout grid classes per item index
  const getBentoClasses = (index: number) => {
    switch (index) {
      case 0:
        return "col-span-12 lg:col-span-7 h-[360px] sm:h-[400px] lg:h-[440px]";
      case 1:
        return "col-span-12 lg:col-span-5 h-[360px] sm:h-[400px] lg:h-[440px]";
      case 2:
        return "col-span-12 sm:col-span-6 lg:col-span-4 h-[280px] sm:h-[320px]";
      case 3:
        return "col-span-12 sm:col-span-6 lg:col-span-4 h-[280px] sm:h-[320px]";
      case 4:
        return "col-span-12 lg:col-span-4 h-[280px] sm:h-[320px]";
      default:
        return "col-span-12 lg:col-span-4 h-[300px]";
    }
  };

  return (
    <>
      {/* Editorial Bento Grid */}
      <div className="grid grid-cols-12 gap-6 items-stretch w-full">
        {GALLERY_ITEMS.map((item, idx) => (
          <FadeUp key={item.id} delay={0.08 * idx} className={getBentoClasses(idx)}>
            <BentoLiquidTile
              item={item}
              index={idx}
              onClick={() => setSelectedItem(item)}
            />
          </FadeUp>
        ))}
      </div>

      <Lightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
};
