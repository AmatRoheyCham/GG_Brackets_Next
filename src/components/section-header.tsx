import { ReactNode } from "react";

export const SectionHeader = ({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
}) => {
  return (
    <div className="flex justify-between items-end border-b-2 border-steel pb-4 mb-8 relative">
      <div className="absolute bottom-0 left-0 w-32 h-[2px] bg-acid" />
      <div>
        {eyebrow && <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">// {eyebrow}</div>}
        <h2 className="font-display font-black text-3xl md:text-4xl text-foreground tracking-tight uppercase">{title}</h2>
      </div>
      {action}
    </div>
  );
};
