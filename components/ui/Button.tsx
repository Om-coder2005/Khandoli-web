import React from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";

export type ButtonVariant = "yellow" | "black" | "outline";

export interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  showArrow?: boolean;
  disabled?: boolean;
  loading?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
  ariaLabel?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "yellow",
  href,
  onClick,
  showArrow = false,
  disabled = false,
  loading = false,
  type = "button",
  className = "",
  ariaLabel,
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-bold uppercase tracking-wider text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer select-none active:scale-[0.98]";

  const variantStyles: Record<ButtonVariant, string> = {
    yellow:
      "bg-[#FCC500] text-black hover:bg-black hover:text-[#FCC500]",
    black:
      "bg-black text-white hover:bg-[#FCC500] hover:text-black",
    outline:
      "bg-transparent text-black border border-black/30 hover:bg-black hover:text-white hover:border-black",
  };

  const combinedClasses = `${baseStyles} ${variantStyles[variant]} ${
    disabled || loading ? "opacity-60 pointer-events-none" : ""
  } ${className}`;

  const content = (
    <>
      {loading ? (
        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
      ) : null}
      <span>{children}</span>
      {showArrow && !loading && (
        <ArrowRight className="w-5 h-5 ml-2.5 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
      )}
    </>
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={`group ${combinedClasses}`} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`group ${combinedClasses}`}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
};
