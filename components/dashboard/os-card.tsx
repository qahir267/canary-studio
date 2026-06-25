import { GlassPanel } from "@/components/ui";
import { cn } from "@/lib/utils";

type OSCardProps = {
  title: string;
  eyebrow?: string;
  className?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
};

export function OSCard({ title, eyebrow, className, children, action }: OSCardProps) {
  return (
    <GlassPanel className={cn("rounded-[30px] p-5", className)}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          {eyebrow ? <p className="text-[11px] uppercase tracking-[0.28em] text-white/34">{eyebrow}</p> : null}
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-white">{title}</h2>
        </div>
        {action}
      </div>
      {children}
    </GlassPanel>
  );
}
