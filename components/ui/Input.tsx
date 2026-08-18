import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  id,
  className = "",
  ...props
}) => {
  const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div className="flex flex-col space-y-1.5 w-full">
      <label
        htmlFor={inputId}
        className="text-xs font-bold uppercase tracking-wider text-black"
      >
        {label}
      </label>
      <input
        id={inputId}
        className={`w-full px-4 py-3 bg-[#FCC500] text-black font-medium border border-black/20 rounded-xl placeholder:text-black/60 focus:bg-white focus:outline-none focus:border-black focus-visible:ring-2 focus-visible:ring-black transition-colors ${
          error ? "border-red-600" : ""
        } ${className}`}
        {...props}
      />
      {error && <span className="text-xs font-bold text-red-600 mt-1">{error}</span>}
    </div>
  );
};
