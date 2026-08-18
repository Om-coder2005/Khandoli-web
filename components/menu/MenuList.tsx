import React from "react";
import { MenuItem } from "@/data/menus";

export interface MenuListProps {
  items: MenuItem[];
  selectedCategory: string;
}

export const MenuList: React.FC<MenuListProps> = ({
  items,
  selectedCategory,
}) => {
  const filteredItems =
    selectedCategory === "ALL"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  if (filteredItems.length === 0) {
    return (
      <div className="py-12 text-center border border-dashed border-black/20 rounded-2xl">
        <p className="text-base font-bold uppercase tracking-wider text-[#757575]">
          NO MENU ITEMS AVAILABLE IN THIS CATEGORY.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {filteredItems.map((item, index) => {
        const isHighlighted = item.featured || index < 3;
        return (
          <div
            key={item.id}
            className={`p-6 border border-black/10 rounded-2xl transition-all duration-300 ${
              isHighlighted
                ? "bg-[#FCC500] text-black shadow-sm"
                : "bg-white text-black hover:bg-gray-50 hover:border-black/30 shadow-sm"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="flex items-baseline space-x-3">
                <span className="text-xs font-mono font-bold text-black/50">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight">
                    {item.name}
                  </h3>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider mt-1 ${
                      isHighlighted ? "text-black/80" : "text-[#757575]"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="sm:text-right pt-2 sm:pt-0 border-t sm:border-t-0 border-black/10">
                <span className="text-lg font-mono font-bold">
                  {item.pricePlaceholder || "₹ —"}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
