import React from "react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  error,
  id,
  className = "",
  ...props
}) => {
  const inputId =
    id || `select-${label ? label.toLowerCase().replace(/\s+/g, "-") : "custom"}`;

  return (
    <div className="flex flex-col space-y-1.5 w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-bold uppercase tracking-wider text-black"
        >
          {label}
        </label>
      )}
      <div className="relative w-full">
        <select
          id={inputId}
          className={`w-full px-4 py-3 bg-[#FCC500] text-black font-bold uppercase tracking-wider border border-black/20 rounded-xl appearance-none focus:outline-none focus:border-black focus-visible:ring-2 focus-visible:ring-black cursor-pointer pr-10 truncate ${
            error ? "border-red-600" : ""
          } ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-white text-black font-semibold">
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-black font-bold text-sm">
          ↓
        </div>
      </div>
      {error && <span className="text-xs font-bold text-red-600 mt-1">{error}</span>}
    </div>
  );
};
