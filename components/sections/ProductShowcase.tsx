import React from "react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { PRODUCTS } from "@/data/products";
import { FadeUp } from "../animation/FadeUp";

export const ProductShowcase: React.FC = () => {
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <section className="w-full bg-white py-16 sm:py-24 border-b border-black/10">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <FadeUp>
            <SectionHeading
              tag="OUR SIZZLING PRODUCTS"
              title="THE DISHES PEOPLE COME BACK FOR."
            />
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-sm sm:text-base font-medium text-[#757575] max-w-sm">
              Featured recipes, presented with space instead of heavy card UI.
            </p>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredProducts.map((product, idx) => (
            <FadeUp key={product.id} delay={0.1 * idx}>
              <div className="group flex flex-col space-y-4">
                {/* Image Container with rounded-2xl & smooth hover scale */}
                <div
                  className={`w-full aspect-[4/3] border border-black/10 rounded-2xl overflow-hidden transition-transform duration-500 ease-out group-hover:scale-[1.025] flex items-center justify-center p-6 shadow-sm ${
                    idx === 1 ? "bg-[#FCC500]" : "bg-[#F8F8F8]"
                  }`}
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-black text-center">
                    {product.name} PHOTOGRAPH
                  </span>
                </div>

                {/* Product Meta */}
                <div className="flex items-baseline justify-between pt-2 border-t border-black/10">
                  <h3 className="text-lg font-extrabold uppercase tracking-tight text-black">
                    {product.name}
                  </h3>
                  <span className="text-sm font-mono font-bold text-black/70">
                    {product.pricePlaceholder}
                  </span>
                </div>
                <p className="text-xs font-medium text-[#757575]">
                  {product.description}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
};
