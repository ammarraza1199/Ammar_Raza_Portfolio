import React from "react";
import { cn } from "../../utils/cn";
import { motion, type HTMLMotionProps } from "framer-motion";

export interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  as?: React.ElementType | string;
  href?: string;
  to?: string;
  target?: string;
  rel?: string;
  download?: boolean;
}

export const Button = React.forwardRef<HTMLElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", as = "button", children, ...props }, ref) => {
    const variants = {
      primary: "bg-primary/10 text-primary border border-primary/50 hover:bg-primary/20 shadow-[0_0_15px_rgba(0,212,255,0.15)] hover:shadow-[0_0_25px_rgba(0,212,255,0.3)]",
      secondary: "bg-secondary/10 text-secondary border border-secondary/50 hover:bg-secondary/20 shadow-[0_0_15px_rgba(124,58,237,0.15)] hover:shadow-[0_0_25px_rgba(124,58,237,0.3)]",
      outline: "bg-transparent text-foreground border border-white/20 hover:border-white/50 hover:bg-white/5",
      ghost: "bg-transparent text-white/50 hover:text-white hover:bg-white/5 border border-transparent",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-5 py-2.5 text-base",
      lg: "px-8 py-3.5 text-lg font-medium",
    };

    const Component = motion(as as any) as any;

    return (
      <Component
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center rounded-md font-display transition-colors duration-300 backdrop-blur-sm",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Button.displayName = "Button";
