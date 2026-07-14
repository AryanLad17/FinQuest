import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export default function Card({ children, className, glass = true }) {
  return (
    <div
      className={twMerge(
        clsx(
          "rounded-2xl border",
          glass
            ? "bg-vault-surface/60 backdrop-blur-xl border-white/5"
            : "bg-vault-surface border-white/10",
          "card-3d"
        ),
        className
      )}
    >
      {children}
    </div>
  );
}
