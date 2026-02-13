import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline" | "accent";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium font-mono uppercase tracking-wider",
        {
          "bg-primary/15 text-primary border border-primary/20": variant === "default",
          "bg-white/5 text-muted-foreground border border-border": variant === "secondary",
          "border border-border text-muted-foreground": variant === "outline",
          "bg-accent/15 text-accent border border-accent/20": variant === "accent",
        },
        className
      )}
      {...props}
    />
  );
}
