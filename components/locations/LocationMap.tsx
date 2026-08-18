"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Outlet } from "@/data/outlets";

export interface LocationMapProps {
  outlets: Outlet[];
  selectedOutletId?: string;
  onSelectOutlet?: (outlet: Outlet) => void;
}

export const LocationMap: React.FC<LocationMapProps> = ({
  outlets,
  selectedOutletId,
  onSelectOutlet,
}) => {
  const [mounted, setMounted] = useState(false);
  const [activeOutlet, setActiveOutlet] = useState<Outlet | null>(
    outlets.find((o) => o.id === selectedOutletId) || outlets[0] || null
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (selectedOutletId) {
      const found = outlets.find((o) => o.id === selectedOutletId);
      if (found) setActiveOutlet(found);
    }
  }, [selectedOutletId, outlets]);

  if (!mounted) {
    return (
      <div className="w-full h-[500px] bg-gray-100 border border-black/10 rounded-3xl flex items-center justify-center">
        <span className="text-xs font-bold uppercase tracking-widest text-[#757575]">
          LOADING MAP...
        </span>
      </div>
    );
  }

  // Dynamic import of Leaflet components for SSR safety
  const { MapContainer, TileLayer, Marker, Popup } = require("react-leaflet");
  const L = require("leaflet");
  require("leaflet/dist/leaflet.css");

  // Filter outlets with valid coordinates
  const validOutlets = outlets.filter(
    (o) => typeof o.latitude === "number" && typeof o.longitude === "number"
  );

  const createCustomIcon = (isSelected: boolean) =>
    L.divIcon({
      className: "custom-khandoli-marker",
      html: `<div style="
        width: ${isSelected ? "28px" : "22px"};
        height: ${isSelected ? "28px" : "22px"};
        background-color: #FCC500;
        border: ${isSelected ? "3px" : "2px"} solid #000000;
        border-radius: 50%;
        box-shadow: 0 4px 6px rgba(0,0,0,0.2);
        transition: all 0.2s ease;
      "></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });

  const centerLat =
    activeOutlet?.latitude && activeOutlet?.longitude
      ? activeOutlet.latitude
      : 16.7049;
  const centerLng =
    activeOutlet?.latitude && activeOutlet?.longitude
      ? activeOutlet.longitude
      : 74.2433;

  return (
    <div className="w-full h-[500px] lg:h-[600px] border border-black/10 rounded-3xl relative overflow-hidden bg-gray-100 shadow-sm">
      <MapContainer
        center={[centerLat, centerLng]}
        zoom={13}
        scrollWheelZoom={false}
        className="w-full h-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {validOutlets.map((outlet) => {
          const isSelected = activeOutlet?.id === outlet.id;
          return (
            <Marker
              key={outlet.id}
              position={[outlet.latitude!, outlet.longitude!]}
              icon={createCustomIcon(isSelected)}
              eventHandlers={{
                click: () => {
                  setActiveOutlet(outlet);
                  if (onSelectOutlet) onSelectOutlet(outlet);
                },
              }}
            >
              <Popup className="khandoli-popup">
                <div className="p-2 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#FCC500] bg-black px-2 py-0.5 inline-block rounded-md">
                    KHANDOLI OUTLET
                  </span>
                  <h4 className="text-base font-extrabold uppercase text-black leading-tight">
                    {outlet.name}
                  </h4>
                  <p className="text-xs font-medium text-gray-700">{outlet.address}</p>
                  <p className="text-xs font-bold text-black">{outlet.hours}</p>
                  <div className="pt-2">
                    <Link
                      href={`/locations/${outlet.slug}`}
                      className="inline-block bg-[#FCC500] text-black font-bold text-xs uppercase tracking-wider px-3 py-1.5 border border-black/20 rounded-lg hover:bg-black hover:text-white transition-colors"
                    >
                      VIEW OUTLET →
                    </Link>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Subtle overlay notice when selected outlet coordinates are pending */}
      {(!activeOutlet?.latitude || !activeOutlet?.longitude) && (
        <div className="absolute top-4 right-4 z-10 bg-black/90 text-white px-3 py-1.5 border border-black/20 rounded-lg font-bold text-[11px] uppercase tracking-wider shadow-md">
          📍 Map pin pending coordinates
        </div>
      )}
    </div>
  );
};
