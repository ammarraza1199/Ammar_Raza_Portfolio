import React from "react";
import { cn } from "../../utils/cn";
import { motion, type HTMLMotionProps } from "framer-motion";

interface CardProps extends HTMLMotionProps<"div"> {
  hoverGlow?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverGlow = false, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          "bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-xl relative overflow-hidden group transition-all duration-300",
          hoverGlow && "hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,212,255,0.15)]",
          className
        )}
        {...(hoverGlow ? { whileHover: { y: -5, transition: { duration: 0.2 } } } : {})}
        {...props}
      >
        {/* Subtle mesh gradient blob on hover if hoverGlow is true */}
        {hoverGlow && (
          <div className="absolute -inset-full bg-gradient-to-tr from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />
        )}
        <div className="relative z-10">{children as React.ReactNode}</div>
      </motion.div>
    );
  }
);

Card.displayName = "Card";
