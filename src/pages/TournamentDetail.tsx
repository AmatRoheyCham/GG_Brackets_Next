import { useParams, Link } from "react-router-dom";
import { SiteLayout } from "@/components/site-layout";
import { tournaments } from "@/data/mock";
import { StatusBadge } from "@/components/status-badge";
import { SectionHeader } from "@/components/section-header";
import { ArrowLeft, Trophy, Users, Calendar, Shield } from "lucide-react";

// Bracket data — single elim 8 teams
const bracket = {
  rounds: [
    {
      name: "QUARTERS",
      matches: [
        { a: "PHANTOM_8", b: "VOID_RUN", scoreA: 2, scoreB: 0, winner: "a" as const },
        { a: "NULL_PTR", b: "GLITCH_K", scoreA: 1, scoreB: 2, winner: "b" as const },
        { a: "DRIFTERS", b: "APEX_OPS", scoreA: 2, scoreB: 1, winner: "a" as const },
        { a: "RYU.exe", b: "0xNULL", scoreA: 0, scoreB: 2, winner: "b" as const },
      ],
    },
    {
      name: "SEMIS",
      matches: [
        { a: "PHANTOM_8", b: "GLITCH_K", scoreA: 2, scoreB: 1, winner: "a" as const },
        { a: "DRIFTERS", b: "0xNULL", scoreA: 1, scoreB: 2, winner: "b" as const, live: true },
      ],
    },
    {
      name: "GRAND FINAL",
      matches: [{ a: "PHANTOM_8", b: "0xNULL", scoreA: 0, scoreB: 0, winner: null, pending: true }],
    },
  ],
};

const TournamentDetail = () => {
  const { slug } = useParams();
  const t = tournaments.find((x) => x.slug === slug) ?? tournaments[0];

  return (
    <SiteLayout>
      {/* Banner */}
      <section className="relative border-b-4 border-steel overflow-hidden">
        <div className="absolute inset-0">
          <img src={t.image} alt={t.name} className="w-full h-full object-cover grayscale contrast-125 opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
          <div className="absolute inset-0 bg-stripes opacity-20" />
        </div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 relative z-10">
          <Link to="/tournaments" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-acid mb-6">
            <ArrowLeft className="size-3" /> All Brackets
          </Link>
          <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              {t.organizer} // {t.format} // {t.region}
            </div>
            <StatusBadge status={t.status} />
          </div>
          <h1 className="font-display font-black text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter text-foreground drop-shadow-[4px_4px_0_hsl(var(--magenta))] max-w-4xl">
            {t.name}
          </h1>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-px bg-steel border-2 border-steel max-w-3xl">
            {[
              { i: Trophy, l: "BOUNTY", v: t.prize, c: "text-acid" },
              { i: Users, l: "SLOTS", v: `${t.slots.taken}/${t.slots.total}`, c: "text-foreground" },
              { i: Calendar, l: "STARTS", v: t.starts, c: "text-cyan" },
              { i: Shield, l: "FORMAT", v: t.bracketType, c: "text-magenta" },
            ].map((s) => (
              <div key={s.l} className="bg-background p-4">
                <s.i className="size-4 text-muted-foreground mb-2" />
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{s.l}</div>
                <div className={`font-display font-black text-lg tabular-nums ${s.c}`}>{s.v}</div>
              </div>
            ))}
          </div>
          <button className="mt-8 bg-acid text-black font-display font-black text-lg px-8 py-4 border-2 border-acid shadow-arcade hover:shadow-none hover:translate-x-1.5 hover:translate-y-1.5 transition-all uppercase">
            Register Squad [&gt;]
          </button>
        </div>
      </section>

      {/* Bracket */}
      <section className="px-6 lg:px-10 py-16">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeader eyebrow="ELIMINATION TREE" title="Bracket // Single Elim" />
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-12 min-w-[900px]">
              {bracket.rounds.map((round, ri) => (
                <div key={round.name} className="flex-1 flex flex-col" style={{ justifyContent: "space-around" }}>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4 font-bold border-b border-steel pb-2">
                    [{round.name}]
                  </div>
                  <div className="flex flex-col gap-8 flex-1 justify-around">
                    {round.matches.map((m, mi) => (
                      <div
                        key={mi}
                        className={`bg-card border-2 ${
                          (m as { live?: boolean }).live ? "border-magenta animate-pulse-glow" : "border-steel"
                        } ${m.winner ? "" : "border-dashed"} group hover:border-acid transition-colors`}
                      >
                        <div className="flex items-center justify-between px-4 py-2.5 border-b border-steel">
                          <span className={`font-display font-bold text-sm uppercase ${m.winner === "a" ? "text-acid" : "text-foreground"}`}>
                            {m.a}
                          </span>
                          <span className="font-display font-black text-xl tabular-nums">{m.scoreA}</span>
                        </div>
                        <div className="flex items-center justify-between px-4 py-2.5">
                          <span className={`font-display font-bold text-sm uppercase ${m.winner === "b" ? "text-acid" : "text-foreground"}`}>
                            {m.b}
                          </span>
                          <span className="font-display font-black text-xl tabular-nums">{m.scoreB}</span>
                        </div>
                        {(m as { live?: boolean }).live && (
                          <div className="bg-magenta text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 text-center">
                            ◉ LIVE NOW
                          </div>
                        )}
                        {(m as { pending?: boolean }).pending && (
                          <div className="bg-steel text-muted-foreground text-[10px] font-black uppercase tracking-widest px-3 py-1 text-center">
                            AWAITING SEMIS
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Rules + Schedule */}
      <section className="px-6 lg:px-10 py-16 bg-card border-y-2 border-steel">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <SectionHeader eyebrow="PROTOCOL" title="Match Schedule" />
            <div className="border-2 border-steel bg-background">
              {[
                { t: "10:00Z", a: "PHANTOM_8 vs VOID_RUN", s: "completed" },
                { t: "11:30Z", a: "NULL_PTR vs GLITCH_K", s: "completed" },
                { t: "14:00Z", a: "DRIFTERS vs 0xNULL", s: "live" },
                { t: "16:30Z", a: "PHANTOM_8 vs GLITCH_K", s: "upcoming" },
                { t: "19:00Z", a: "GRAND FINAL", s: "upcoming" },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-steel last:border-0 items-center text-sm uppercase tracking-wide">
                  <div className="col-span-2 font-mono text-cyan tabular-nums">{row.t}</div>
                  <div className="col-span-7 font-display font-bold">{row.a}</div>
                  <div className="col-span-3 text-right">
                    <span
                      className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 ${
                        row.s === "live"
                          ? "bg-magenta text-white animate-pulse"
                          : row.s === "completed"
                          ? "bg-steel text-muted-foreground"
                          : "bg-cyan text-black"
                      }`}
                    >
                      {row.s}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeader eyebrow="RULESET" title="Conduct" />
            <div className="bg-background border-2 border-steel p-6 space-y-4 text-sm">
              {[
                "BO3 BRACKET / BO5 GRAND FINAL",
                "FAIR PLAY ENFORCED. ZERO TOLERANCE.",
                "MATCHES VOID AFTER 5 MIN NO-SHOW",
                "STREAM DELAY: 90s ENFORCED",
                "PRIZE PAYOUT: T+24H POST-FINAL",
              ].map((r, i) => (
                <div key={i} className="flex gap-3 text-muted-foreground uppercase tracking-wide">
                  <span className="text-acid font-bold shrink-0">[{String(i + 1).padStart(2, "0")}]</span>
                  <span>{r}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default TournamentDetail;
