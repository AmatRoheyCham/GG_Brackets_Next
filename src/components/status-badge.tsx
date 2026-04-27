import { cn } from "@/lib/utils";

type Status = "live" | "open" | "upcoming" | "completed";

const config: Record<Status, { label: string; bg: string; text: string; pulse?: boolean }> = {
  live: { label: "[REC] LIVE NOW", bg: "bg-magenta", text: "text-white", pulse: true },
  open: { label: "REG. OPEN", bg: "bg-acid", text: "text-black" },
  upcoming: { label: "UPCOMING", bg: "bg-cyan", text: "text-black" },
  completed: { label: "COMPLETED", bg: "bg-steel", text: "text-foreground" },
};

export const StatusBadge = ({ status, className }: { status: Status; className?: string }) => {
  const c = config[status];
  return (
    <div
      className={cn(
        "inline-flex items-center text-[10px] font-black uppercase tracking-widest px-3 py-1 shadow-arcade-sm",
        c.bg,
        c.text,
        c.pulse && "animate-pulse",
        className,
      )}
    >
      {c.label}
    </div>
  );
};
