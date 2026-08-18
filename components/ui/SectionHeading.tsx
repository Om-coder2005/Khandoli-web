import React from "react";

export interface SectionHeadingProps {
  tag?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  tag,
  title,
  subtitle,
  align = "left",
  dark = false,
  className = "",
}) => {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      {tag && (
        <span className="inline-block bg-[#FCC500] text-black text-xs font-bold tracking-widest uppercase px-3 py-1 mb-3 border border-black">
          {tag}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[1.05] ${
          dark ? "text-white" : "text-black"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg md:text-xl font-medium max-w-2xl ${
            dark ? "text-gray-300" : "text-[#757575]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
