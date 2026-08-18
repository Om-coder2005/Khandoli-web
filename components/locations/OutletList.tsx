import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Outlet } from "@/data/outlets";

export interface OutletListProps {
  outlets: Outlet[];
  selectedOutletId?: string;
  onSelectOutlet?: (outlet: Outlet) => void;
}

export const OutletList: React.FC<OutletListProps> = ({
  outlets,
  selectedOutletId,
  onSelectOutlet,
}) => {
  return (
    <div className="w-full bg-[#FCC500] border border-black/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-black mb-6 border-b border-black/20 pb-2">
          OUR OUTLETS
        </h3>
        <div className="space-y-4">
          {outlets.map((outlet) => {
            const isSelected = selectedOutletId === outlet.id;
            return (
              <div
                key={outlet.id}
                onClick={() => onSelectOutlet && onSelectOutlet(outlet)}
                className={`group p-4 border border-black/10 rounded-2xl cursor-pointer transition-all duration-300 ${
                  isSelected
                    ? "bg-black text-white shadow-sm"
                    : "bg-white text-black hover:bg-black hover:text-white hover:border-black/30 shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-extrabold uppercase tracking-tight">
                      {outlet.name}
                    </h4>
                    <p className="text-xs font-medium opacity-80 mt-1">
                      {outlet.address}
                    </p>
                  </div>
                  <Link
                    href={`/locations/${outlet.slug}`}
                    className="p-2 border border-current rounded-xl hover:scale-110 transition-transform"
                    aria-label={`View ${outlet.name}`}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-black/20 text-xs font-bold uppercase tracking-wider text-black">
        Select an outlet to view on map or click arrow for outlet menu.
      </div>
    </div>
  );
};
