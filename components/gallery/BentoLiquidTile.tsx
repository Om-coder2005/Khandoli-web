"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { GalleryItem } from "@/data/gallery";

export interface BentoLiquidTileProps {
  item: GalleryItem;
  index: number;
  onClick: () => void;
}

export const BentoLiquidTile: React.FC<BentoLiquidTileProps> = ({
  item,
  index,
  onClick,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Multipliers for tile intensity
  const intensityMap: Record<number, { maxMove: number; maxRotate: number; maxScale: number }> = {
    0: { maxMove: 14, maxRotate: 1.2, maxScale: 1.04 }, // FOOD (Strongest)
    1: { maxMove: 10, maxRotate: 0.8, maxScale: 1.03 }, // PEOPLE (Soft)
    2: { maxMove: 6, maxRotate: 0.4, maxScale: 1.02 },  // OUTLETS (Subtle drift)
    3: { maxMove: 4, maxRotate: 0.3, maxScale: 1.015 }, // DETAILS (Micro)
    4: { maxMove: 11, maxRotate: 0.9, maxScale: 1.035 }, // KHANDOLI (Medium/Strong)
  };

  const currentIntensity = intensityMap[index] || { maxMove: 8, maxRotate: 0.6, maxScale: 1.025 };

  // Motion values for smooth liquid tracking
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotate = useMotionValue(0);
  const rawScale = useMotionValue(1);

  // Viscous spring physics (soft, liquid decay, zero bounce)
  const springConfig = { stiffness: 180, damping: 24, mass: 0.8 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);
  const smoothRotate = useSpring(rawRotate, springConfig);
  const smoothScale = useSpring(rawScale, springConfig);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    // Disable interaction on touch/pen devices
    if (e.pointerType !== "mouse" || shouldReduceMotion) return;
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Relative mouse offset normalized from -1 to 1
    const normX = (e.clientX - centerX) / (rect.width / 2);
    const normY = (e.clientY - centerY) / (rect.height / 2);

    // Apply restrained liquid movement
    rawX.set(normX * currentIntensity.maxMove);
    rawY.set(normY * currentIntensity.maxMove);
    rawRotate.set(normX * currentIntensity.maxRotate);
    rawScale.set(currentIntensity.maxScale);
  };

  const handlePointerLeave = () => {
    if (shouldReduceMotion) return;
    // Viscous decay back to resting state
    rawX.set(0);
    rawY.set(0);
    rawRotate.set(0);
    rawScale.set(1);
  };

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group relative w-full h-full border border-black/10 rounded-3xl cursor-pointer overflow-hidden flex flex-col justify-between p-6 sm:p-8 shadow-sm transition-shadow duration-300 hover:shadow-md"
      style={{ backgroundColor: item.placeholderColor || "#FCC500" }}
    >
      {/* Liquid Image / Surface Canvas */}
      <motion.div
        className="absolute inset-0 w-full h-full pointer-events-none rounded-3xl"
        style={
          shouldReduceMotion
            ? {}
            : {
                x: smoothX,
                y: smoothY,
                rotate: smoothRotate,
                scale: smoothScale,
              }
        }
      >
        <div
          className="w-full h-full bg-cover bg-center opacity-90 transition-opacity duration-300 group-hover:opacity-100"
          style={{ backgroundColor: item.placeholderColor || "#FCC500" }}
        />
      </motion.div>

      {/* Category Badge & Index */}
      <div className="flex items-center justify-between z-10 w-full pointer-events-none">
        <span className="text-xs font-bold uppercase tracking-widest text-black bg-white px-3 py-1 border border-black/20 rounded-lg shadow-sm">
          {item.category}
        </span>
        <span className="text-xs font-mono font-bold text-black/60">
          0{index + 1}
        </span>
      </div>

      {/* Title Overlay with contained bounds */}
      <div className="z-10 w-full bg-white/95 backdrop-blur-sm p-4 sm:p-5 border border-black/10 rounded-2xl transition-all duration-300 ease-out group-hover:translate-y-[-2px] shadow-sm overflow-hidden pointer-events-none">
        <h3 className="text-base sm:text-lg lg:text-xl font-extrabold uppercase tracking-tight text-black truncate">
          {item.title}
        </h3>
        <p className="text-xs font-medium text-[#757575] mt-1 transition-colors group-hover:text-black truncate">
          Click to view photograph →
        </p>
      </div>
    </div>
  );
};
