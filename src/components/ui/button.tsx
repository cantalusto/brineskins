import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";
import { motion, type HTMLMotionProps } from "framer-motion";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "glow";
  size?: "sm" | "md" | "lg" | "icon";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    const baseStyles = "relative inline-flex items-center justify-center font-black font-display uppercase tracking-tighter transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 active:scale-[0.96]";

    const variants = {
      default: "bg-white text-black rounded-full shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_10px_20px_-5px_rgba(0,0,0,0.5)] hover:bg-primary hover:text-white hover:shadow-[0_20px_40px_-10px_rgba(176,102,255,0.5)]",
      secondary: "bg-[#1a1a2e] text-white rounded-full border border-white/5 hover:border-white/20 hover:bg-white/5 shadow-xl",
      outline: "border-2 border-white/10 bg-transparent text-white hover:bg-white hover:text-black rounded-full",
      ghost: "text-white/40 hover:text-white transition-colors rounded-full",
      destructive: "bg-red-500 text-white rounded-full shadow-[0_10px_20px_-5px_rgba(239,68,68,0.3)]",
      glow: "bg-primary text-white rounded-full shadow-[0_0_0_1px_rgba(176,102,255,0.2),0_20px_40px_-10px_rgba(176,102,255,0.6)] hover:shadow-[0_25px_50px_-12px_rgba(176,102,255,0.8)] hover:-translate-y-1",
    };

    const sizes = {
      sm: "h-10 px-6 text-xs gap-2",
      md: "h-14 px-8 text-sm gap-2",
      lg: "h-16 px-12 text-base gap-3",
      icon: "h-12 w-12 p-0",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.95 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...(props as HTMLMotionProps<"button">)}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, type ButtonProps };
