"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionItemData {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
}

export interface AccordionProps {
  items: AccordionItemData[];
  defaultOpenId?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  defaultOpenId,
}) => {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenId || items[0]?.id || null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full divide-y divide-black/20 border-y border-black/20">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-5">
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-black group"
              aria-expanded={isOpen}
            >
              <div className="flex items-baseline space-x-4">
                <span className="text-xs font-mono font-bold text-black/50">
                  0{index + 1}
                </span>
                <span className="text-xl sm:text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-black group-hover:text-black/70 transition-colors">
                  {item.title}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-black transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="mt-3 pl-8 sm:pl-10 pr-4 space-y-2 text-sm sm:text-base font-medium text-[#757575]">
                {item.subtitle && (
                  <p className="font-bold text-black uppercase tracking-wider text-xs">
                    {item.subtitle}
                  </p>
                )}
                <p>{item.content}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
