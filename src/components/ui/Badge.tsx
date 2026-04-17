import React from "react";
import { cn } from "../../utils/cn";
import { motion, type HTMLMotionProps } from "framer-motion";

interface BadgeProps extends HTMLMotionProps<"span"> {
  variant?: "primary" | "secondary" | "outline";
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "primary", children, ...props }, ref) => {
    const variants = {
      primary: "bg-primary/20 text-primary border border-primary/50 shadow-[0_0_10px_rgba(0,212,255,0.2)]",
      secondary: "bg-secondary/20 text-secondary border border-secondary/50 shadow-[0_0_10px_rgba(124,58,237,0.2)]",
      outline: "bg-white/5 border border-white/20 text-foreground/80",
    };

    return (
      <motion.span
        ref={ref}
        whileHover={{ scale: 1.05 }}
        className={cn(
          "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium font-mono backdrop-blur-sm cursor-default transition-colors duration-200",
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </motion.span>
    );
  }
);

Badge.displayName = "Badge";
