import { cn } from "@/lib/utils";
import { forwardRef } from "react";

type PillButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
};

export const PillButton = forwardRef<HTMLButtonElement, PillButtonProps>(
  ({ className, active = false, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-medium transition duration-200",
          active
            ? "border-lime/80 bg-lime text-black shadow-[0_0_30px_rgba(200,255,61,0.2)]"
            : "border-white/10 bg-white/5 text-white/80 hover:border-white/20 hover:bg-white/10",
          className,
        )}
        {...props}
      />
    );
  },
);

PillButton.displayName = "PillButton";
