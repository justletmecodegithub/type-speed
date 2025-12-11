import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface TypographyProps {
  children: ReactNode;
  className?: string;
  variant?: "h1" | "h2" | "h3" | "h4" | "p" | "lead" | "large" | "small" | "muted";
}

export function Typography({ children, className, variant = "p" }: TypographyProps) {
  const variants = {
    h1: "scroll-m-20 text-4xl font-bold tracking-tight lg:text-5xl text-foreground",
    h2: "scroll-m-20 text-3xl font-semibold tracking-tight text-foreground",
    h3: "scroll-m-20 text-2xl font-semibold tracking-tight text-foreground",
    h4: "scroll-m-20 text-xl font-semibold tracking-tight text-foreground",
    p: "leading-7 text-foreground",
    lead: "text-xl text-muted-foreground",
    large: "text-lg font-semibold text-foreground",
    small: "text-sm font-medium leading-none text-foreground",
    muted: "text-sm text-muted-foreground",
  };

  const Component = variant.startsWith("h") ? (variant as "h1" | "h2" | "h3" | "h4") : "p";

  return (
    <Component className={cn(variants[variant], className)}>
      {children}
    </Component>
  );
}
