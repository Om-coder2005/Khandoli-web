import React from "react";

export interface DividerProps {
  className?: string;
  thick?: boolean;
  yellow?: boolean;
}

export const Divider: React.FC<DividerProps> = ({
  className = "",
  thick = false,
  yellow = false,
}) => {
  return (
    <hr
      className={`w-full border-0 ${
        thick ? "h-1" : "h-0.5"
      } ${
        yellow ? "bg-[#FCC500]" : "bg-black"
      } my-8 sm:my-12 md:my-16 ${className}`}
    />
  );
};
