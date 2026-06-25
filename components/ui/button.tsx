import { cn } from "@/lib/utils";
import { forwardRef } from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
};

const variantClassNames = {
  primary:
    "border border-lime/80 bg-lime text-black shadow-[0_0_30px_rgba(200,255,61,0.18)] hover:brightness-105",
  secondary: "border border-white/10 bg-white/5 text-white/80 hover:border-white/20 hover:bg-white/10",
  ghost: "border border-transparent bg-transparent text-white/65 hover:text-white",
};

const sizeClassNames = {
  sm: "px-3 py-2 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "h-14 px-7 text-sm",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "secondary", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition duration-200",
        variantClassNames[variant],
        sizeClassNames[size],
        className,
      )}
      {...props}
    />
  ),
);

Button.displayName = "Button";
