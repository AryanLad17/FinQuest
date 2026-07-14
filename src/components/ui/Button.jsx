import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

const VARIANTS = {
  primary: "bg-vault-gold text-vault-bg hover:bg-yellow-400 shadow-[0_0_20px_rgba(232,197,71,0.3)] hover:shadow-[0_0_30px_rgba(232,197,71,0.5)]",
  outline: "border border-vault-gold text-vault-gold hover:bg-vault-gold/10",
  ghost:   "text-vault-muted hover:text-white hover:bg-white/10",
  danger:  "bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30",
};

const SIZES = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2 text-sm",
  lg: "px-8 py-3 text-base",
};

export default function Button({
  children, variant = "primary", size = "md",
  className, onClick, disabled, type = "button"
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={twMerge(
        clsx(
          "rounded-xl font-adultbody font-medium transition-all duration-200",
          "active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed",
          VARIANTS[variant], SIZES[size]
        ),
        className
      )}
    >
      {children}
    </button>
  );
}
