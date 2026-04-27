import { Link } from "react-router-dom";
import type { Tournament } from "@/data/mock";
import { StatusBadge } from "@/components/status-badge";

const accentByStatus = {
  live: "hover:border-magenta",
  open: "hover:border-acid",
  upcoming: "hover:border-cyan",
  completed: "hover:border-steel",
} as const;

const stripeBgByStatus = {
  live: "bg-magenta",
  open: "bg-acid",
  upcoming: "bg-cyan",
  completed: "bg-steel",
} as const;

const titleHoverByStatus = {
  live: "group-hover:text-magenta",
  open: "group-hover:text-acid",
  upcoming: "group-hover:text-cyan",
  completed: "",
} as const;

export const TournamentCard = ({ t }: { t: Tournament }) => {
  return (
    <Link
      to={`/tournaments/${t.slug}`}
      className={`bg-card border-2 border-steel flex flex-col group transition-colors relative ${accentByStatus[t.status]}`}
    >
      <div className="absolute -top-3 left-4 z-10">
        <StatusBadge status={t.status} />
      </div>
      <div className={`h-48 relative overflow-hidden p-2 pb-0 ${stripeBgByStatus[t.status]}`}>
        <img
          src={t.image}
          loading="lazy"
          alt={t.name}
          className="w-full h-full object-cover mix-blend-multiply grayscale contrast-125 opacity-80 group-hover:scale-105 group-hover:opacity-100 group-hover:mix-blend-normal group-hover:grayscale-0 transition-all duration-500"
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="text-[10px] text-muted-foreground mb-2 font-bold uppercase tracking-widest">
          {t.format} // {t.region}
        </div>
        <h3 className={`font-display font-black text-xl text-foreground leading-tight mb-5 transition-colors ${titleHoverByStatus[t.status]}`}>
          {t.name}
        </h3>
        <div className="mt-auto grid grid-cols-2 gap-4 border-t-2 border-steel pt-4">
          <div>
            <div className="text-[10px] text-muted-foreground mb-1 uppercase tracking-widest">Bounty</div>
            <div className="font-display font-black text-acid text-xl tabular-nums tracking-tighter">{t.prize}</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-muted-foreground mb-1 uppercase tracking-widest">
              {t.status === "open" ? "Slots Left" : t.status === "live" ? "Status" : "Starts"}
            </div>
            <div className="font-display font-black text-foreground text-lg tabular-nums tracking-tighter">
              {t.status === "open"
                ? `${t.slots.total - t.slots.taken}/${t.slots.total}`
                : t.starts}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
