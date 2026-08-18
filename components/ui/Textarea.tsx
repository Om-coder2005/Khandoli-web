import React from "react";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  id,
  className = "",
  rows = 4,
  ...props
}) => {
  const inputId = id || `textarea-${label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div className="flex flex-col space-y-1.5 w-full">
      <label
        htmlFor={inputId}
        className="text-xs font-bold uppercase tracking-wider text-black"
      >
        {label}
      </label>
      <textarea
        id={inputId}
        rows={rows}
        className={`w-full px-4 py-3 bg-white text-black font-medium border border-black/20 rounded-xl placeholder:text-black/60 focus:outline-none focus:border-black focus-visible:ring-2 focus-visible:ring-black transition-colors ${
          error ? "border-red-600" : ""
        } ${className}`}
        {...props}
      />
      {error && <span className="text-xs font-bold text-red-600 mt-1">{error}</span>}
    </div>
  );
};
