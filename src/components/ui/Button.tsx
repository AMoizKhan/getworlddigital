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
    "bg-gradient-to-r from-[#006466] via-[#0b525b] to-[#3e1f47] text-white shadow-md shadow-[#006466]/30 hover:from-[#065a60] hover:via-[#144552] hover:to-[#4d194d] hover:shadow-lg hover:shadow-[#006466]/40 active:scale-[0.98]",
  secondary:
    "border border-[#144552]/30 bg-white text-[#212f45] shadow-xs hover:border-[#006466] hover:bg-[#f0f9f9] hover:text-[#006466] active:scale-[0.98]",
  ghost:
    "border border-[#006466]/40 bg-[#006466]/15 text-[#5eead4] hover:bg-[#006466]/30 hover:text-white active:scale-[0.98]",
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
