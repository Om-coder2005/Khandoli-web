import React from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRODUCTS } from "@/data/products";
import { FadeUp } from "@/components/animation/FadeUp";

export default function ProductsPage() {
  return (
    <div className="py-16 sm:py-24 bg-white min-h-screen">
      <Container>
        <FadeUp>
          <SectionHeading
            tag="OUR PRODUCTS"
            title="OUR SIZZLING PRODUCTS"
            subtitle="Explore our iconic recipes prepared fresh daily across all Khandoli outlets."
          />
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {PRODUCTS.map((product, idx) => (
            <FadeUp key={product.id} delay={0.1 * idx}>
              <div className="border border-black/10 rounded-3xl p-6 bg-white flex flex-col justify-between space-y-4 shadow-sm">
                <div className="space-y-3">
                  <div className="w-full aspect-[4/3] bg-[#FCC500] border border-black/10 rounded-2xl flex items-center justify-center p-4">
                    <span className="text-xs font-bold uppercase text-black text-center">
                      {product.name} PHOTOGRAPH
                    </span>
                  </div>
                  <span className="inline-block bg-black text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md">
                    {product.category}
                  </span>
                  <h3 className="text-2xl font-extrabold uppercase text-black">
                    {product.name}
                  </h3>
                  <p className="text-sm font-medium text-[#757575]">
                    {product.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-black/70">
                    PRICE
                  </span>
                  <span className="text-base font-mono font-bold text-black">
                    {product.pricePlaceholder || "₹ —"}
                  </span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </Container>
    </div>
  );
}
