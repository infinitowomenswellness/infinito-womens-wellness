import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "accent" | "muted" | "outline";
  className?: string;
}

export function Badge({ children, variant = "muted", className }: BadgeProps) {
  const variants = {
    accent: "bg-accent/20 text-accent border border-accent/30",
    muted: "bg-[var(--color-bg-elevated)] text-muted border border-[var(--color-border)]",
    outline: "border border-[var(--color-border)] text-muted",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
