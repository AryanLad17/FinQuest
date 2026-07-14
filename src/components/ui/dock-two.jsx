import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const floatingAnimation = {
  initial: { y: 0 },
  animate: {
    y: [-2, 2, -2],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const DockIconButton = React.forwardRef(
  ({ icon: Icon, label, onClick, className }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.15, y: -4 }}
        whileTap={{ scale: 0.93 }}
        onClick={onClick}
        className={cn(
          "relative group p-3 rounded-xl",
          "hover:bg-white/10 transition-colors duration-200",
          className
        )}
      >
        <Icon className="w-5 h-5 text-white/80 group-hover:text-vault-gold transition-colors duration-200" />
        <span
          className={cn(
            "absolute -top-9 left-1/2 -translate-x-1/2",
            "px-2 py-1 rounded-lg text-xs font-medium",
            "bg-vault-surface border border-white/10 text-white/80",
            "opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100",
            "transition-all duration-150 whitespace-nowrap pointer-events-none shadow-xl"
          )}
        >
          {label}
        </span>
      </motion.button>
    );
  }
);
DockIconButton.displayName = "DockIconButton";

const Dock = React.forwardRef(({ items, className }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "flex items-center justify-center p-2",
        className
      )}
    >
      <motion.div
        initial="initial"
        animate="animate"
        variants={floatingAnimation}
        className={cn(
          "flex items-center gap-1 px-4 py-2 rounded-2xl",
          "backdrop-blur-xl border shadow-2xl",
          "bg-vault-card/90 border-vault-border",
          "hover:border-vault-gold/25 transition-all duration-300"
        )}
      >
        {items.map((item) => (
          <DockIconButton key={item.label} {...item} />
        ))}
      </motion.div>
    </div>
  );
});
Dock.displayName = "Dock";

export { Dock };
