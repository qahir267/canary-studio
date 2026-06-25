type StudioPageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function StudioPageHeader({ eyebrow, title, description }: StudioPageHeaderProps) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.28em] text-magenta">{eyebrow}</p>
      <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-white">{title}</h2>
      <p className="mt-4 max-w-3xl text-base leading-7 text-white/52">{description}</p>
    </div>
  );
}
