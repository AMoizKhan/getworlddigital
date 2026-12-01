import Link from "next/link";
import { type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  type?: "button" | "submit" | "reset";
  className?: string;
  onClick?: () => void;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-[#0284c7] via-[#0d9488] to-[#16a34a] text-white shadow-md shadow-[#0284c7]/30 hover:from-[#0369a1] hover:via-[#0f766e] hover:to-[#15803d] hover:shadow-lg hover:shadow-[#0284c7]/40 active:scale-[0.98]",
  secondary:
    "border border-[#12355b]/30 bg-white text-[#091a30] shadow-xs hover:border-[#0284c7] hover:bg-[#f0f9f9] hover:text-[#0284c7] active:scale-[0.98]",
  ghost:
    "border border-[#0284c7]/40 bg-[#0284c7]/15 text-[#38bdf8] hover:bg-[#0284c7]/30 hover:text-white active:scale-[0.98]",
};

export function Button({
  children,
  href,
  variant = "primary",
  type = "button",
  className = "",
  onClick,
}: ButtonProps) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ease-out cursor-pointer ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
