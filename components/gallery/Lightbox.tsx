"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { GalleryItem } from "@/data/gallery";

export interface LightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ item, onClose }) => {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (item) {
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
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={onClose}
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl bg-white border border-black/10 rounded-3xl p-6 sm:p-10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-black text-white hover:bg-[#FCC500] hover:text-black border border-black/20 rounded-xl transition-colors duration-200"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="space-y-6">
              <div
                className="w-full aspect-video border border-black/10 rounded-2xl flex items-center justify-center p-8 text-center"
                style={{ backgroundColor: item.placeholderColor || "#FCC500" }}
              >
                <span className="text-xl sm:text-2xl font-extrabold uppercase text-black">
                  {item.title} (FULL RESOLUTION IMAGE)
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-black/20 pt-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-black bg-[#FCC500] px-3 py-1 rounded-md inline-block">
                    {item.category}
                  </span>
                  <h3 className="text-2xl font-extrabold uppercase text-black mt-2">
                    {item.title}
                  </h3>
                </div>
                <span className="text-xs font-bold text-[#757575] uppercase">
                  Khandoli Archive Collection
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
