import { cn } from "@/lib/utils/cn";

export function Spinner({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary" />
      <div className="absolute inset-0 h-5 w-5 animate-spin rounded-full border-2 border-transparent border-t-primary/30 [animation-duration:1.5s]" />
    </div>
  );
}
