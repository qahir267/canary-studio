import { cn } from "@/lib/utils";
import { glassPanelClassName } from "@/styles/classes";
import type { HTMLAttributes } from "react";

type GlassPanelProps = HTMLAttributes<HTMLDivElement>;

export function GlassPanel({ className, ...props }: GlassPanelProps) {
  return <div className={cn(glassPanelClassName, className)} {...props} />;
}
