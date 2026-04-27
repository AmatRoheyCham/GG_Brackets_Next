import Link from "next/link";
import { SiteLayout } from "@/components/site-layout";
import { TournamentCard } from "@/components/tournament-card";
import { SectionHeader } from "@/components/section-header";
import { tournaments, games, liveMatches, leaderboard } from "@/data/mock";
import heroArena from "@/assets/hero-arena.jpg";
import { ArrowRight, Trophy, Users, Zap } from "lucide-react";

const Index = () => {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative border-b-4 border-steel overflow-hidden">
        <div className="absolute inset-0 bg-stripes opacity-10 pointer-events-none" />
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-magenta/20 to-transparent pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-3 border-2 border-magenta bg-magenta/10 text-magenta px-3 py-1 w-fit mb-8 font-bold text-xs uppercase tracking-widest">
              <span className="animate-pulse">[!]</span> GLOBAL CIRCUIT // SEASON 04 LIVE
            </div>
            <h1 className="font-display font-black text-foreground text-6xl md:text-8xl lg:text-[8rem] leading-[0.85] tracking-tighter uppercase">
              Strip The
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-acid to-cyan drop-shadow-[4px_4px_0_hsl(var(--magenta))]">
                Veneer.
              </span>
            </h1>
            <p className="mt-8 max-w-[55ch] text-base md:text-lg text-muted-foreground font-medium leading-relaxed lowercase">
              high-stakes combat protocols for tier-1 operators. no algorithmic matchmaking. no safe spaces. drop a coin, initialize the sequence, and take what's yours.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-start gap-5">
              <Link
                href="/tournaments"
                className="bg-acid text-black font-display font-black text-lg md:text-xl px-8 py-4 border-2 border-acid shadow-arcade hover:shadow-none hover:translate-x-1.5 hover:translate-y-1.5 transition-all uppercase tracking-tight"
              >
                Enter Arena [&gt;]
              </Link>
              <Link
                href="/leaderboard"
                className="group bg-card text-foreground font-display font-bold text-lg md:text-xl px-8 py-4 border-2 border-steel hover:border-cyan transition-colors flex items-center gap-3 uppercase"
              >
                Spectate Nodes
                <ArrowRight className="size-5 text-cyan group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex items-center">
            <div className="w-full bg-card border-2 border-steel p-5 relative shadow-arcade">
              <div className="absolute -top-3 -right-3 bg-cyan text-black text-[10px] font-black px-2 py-1 uppercase tracking-widest">
                DATA_STREAM
              </div>
              <div className="flex flex-col gap-3 text-sm">
                {[
                  { k: "PRIZE_POOL_DIST", v: "$4.2M YTD", c: "text-foreground" },
                  { k: "ACTIVE_BOUNTIES", v: "42", c: "text-acid animate-pulse" },
                  { k: "TOP_OPERATOR", v: "0xNULL_V0ID", c: "text-magenta" },
                  { k: "CIRCUIT_NODES", v: "14 SANCTIONED", c: "text-cyan" },
                ].map((row) => (
                  <div key={row.k} className="flex justify-between border-b border-dashed border-steel pb-2 uppercase">
                    <span className="text-muted-foreground text-xs">{row.k}</span>
                    <span className={`font-bold text-xs ${row.c}`}>{row.v}</span>
                  </div>
                ))}
                <div className="mt-3 aspect-video bg-background border border-steel relative overflow-hidden group">
                  <div className="absolute inset-0 bg-cyan/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors" />
                  <img
                    src={heroArena.src}
                    alt="Live arena feed"
                    width={1600}
                    height={900}
                    className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute bottom-2 left-2 text-[10px] text-foreground bg-background/80 px-2 py-0.5 z-20 uppercase tracking-widest">
                    LIVE_FEED // NODE_77
                  </div>
                  <div className="absolute top-2 right-2 z-20 flex items-center gap-1.5 bg-magenta/90 text-white text-[10px] px-2 py-0.5 font-bold animate-pulse">
                    <span className="size-1.5 bg-white rounded-full" /> REC
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED TOURNAMENTS */}
      <section className="px-6 lg:px-10 py-20">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeader
            eyebrow="ACTIVE FRONTS // SANCTIONED"
            title="Featured Brackets"
            action={
              <Link href="/tournaments" className="text-xs font-bold uppercase tracking-widest text-acid hover:text-foreground transition-colors flex items-center gap-2">
                Full Directory <ArrowRight className="size-3" />
              </Link>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {tournaments.slice(0, 3).map((t) => (
              <TournamentCard key={t.id} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* LIVE MATCHES */}
      <section className="px-6 lg:px-10 py-20 bg-card border-y-2 border-steel">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeader
            eyebrow="REAL-TIME // TIER-1"
            title="Live Now"
            action={
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-magenta">
                <span className="size-2 bg-magenta animate-pulse" /> 4 ACTIVE STREAMS
              </div>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {liveMatches.map((m) => (
              <div key={m.id} className="bg-background border-2 border-steel p-4 hover:border-magenta transition-colors group">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{m.game}</span>
                  <span className="text-[10px] text-magenta font-bold uppercase tracking-widest flex items-center gap-1.5">
                    <span className="size-1.5 bg-magenta rounded-full animate-pulse" /> LIVE
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-sm truncate">{m.teamA}</span>
                    <span className="font-display font-black text-2xl tabular-nums text-acid">{m.scoreA}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-sm truncate">{m.teamB}</span>
                    <span className="font-display font-black text-2xl tabular-nums text-foreground">{m.scoreB}</span>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-dashed border-steel flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
                  <span>{m.map}</span>
                  <span className="text-cyan">{m.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GAMES */}
      <section className="px-6 lg:px-10 py-20">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeader eyebrow="SANCTIONED TITLES" title="Battle Stations" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {games.map((g) => (
              <Link key={g.id} href="/tournaments" className="group relative aspect-[4/5] bg-card border-2 border-steel overflow-hidden hover:border-acid transition-colors">
                <img
                  src={g.image}
                  loading="lazy"
                  alt={g.name}
                  className="absolute inset-0 w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <div className="text-[9px] text-muted-foreground uppercase tracking-widest mb-1">{g.genre}</div>
                  <div className="font-display font-black text-sm text-foreground leading-tight">{g.name}</div>
                  <div className="text-[10px] text-acid mt-1 font-bold tabular-nums">{g.players} ONLINE</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERBOARD PREVIEW */}
      <section className="px-6 lg:px-10 py-20 bg-card border-y-2 border-steel">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeader
            eyebrow="GLOBAL ELO // TOP 10"
            title="Operator Rankings"
            action={
              <Link href="/leaderboard" className="text-xs font-bold uppercase tracking-widest text-acid hover:text-foreground transition-colors flex items-center gap-2">
                Full Ladder <ArrowRight className="size-3" />
              </Link>
            }
          />
          <div className="bg-background border-2 border-steel">
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b-2 border-steel text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
              <div className="col-span-1">RNK</div>
              <div className="col-span-4">OPERATOR</div>
              <div className="col-span-3 hidden md:block">CLAN</div>
              <div className="col-span-2 text-right">ELO</div>
              <div className="col-span-2 text-right">W/Δ</div>
            </div>
            {leaderboard.slice(0, 6).map((p) => (
              <div key={p.rank} className="grid grid-cols-12 gap-4 px-5 py-4 border-b border-steel last:border-0 hover:bg-card transition-colors text-sm uppercase">
                <div className="col-span-1 font-display font-black text-lg tabular-nums text-foreground">
                  {String(p.rank).padStart(2, "0")}
                </div>
                <div className="col-span-4 flex items-center gap-3">
                  <div className="size-8 bg-card border border-steel flex items-center justify-center text-[10px] font-bold text-acid shrink-0">
                    {p.name.slice(0, 2)}
                  </div>
                  <span className="font-bold truncate">{p.name}</span>
                </div>
                <div className="col-span-3 hidden md:block text-muted-foreground self-center">{p.team}</div>
                <div className="col-span-2 text-right font-display font-black text-acid tabular-nums self-center">
                  {p.elo}
                </div>
                <div className="col-span-2 text-right tabular-nums self-center">
                  <span className="text-foreground">{p.wins}</span>{" "}
                  <span className={p.change > 0 ? "text-acid" : p.change < 0 ? "text-magenta" : "text-muted-foreground"}>
                    {p.change > 0 ? `+${p.change}` : p.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 lg:px-10 py-20">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeader eyebrow="PROTOCOL // 3 STEPS" title="Initialization Sequence" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { n: "01", icon: Users, title: "Connect ID", body: "Bind your operator credentials. Link game accounts. Calibrate your loadout." },
              { n: "02", icon: Zap, title: "Lock Bracket", body: "Browse sanctioned events. Filter by region, format, and bounty tier. Reserve your slot." },
              { n: "03", icon: Trophy, title: "Take The Pot", body: "Execute matches. Deterministic resolution. Instant on-chain prize disbursement." },
            ].map((s) => (
              <div key={s.n} className="bg-card border-2 border-steel p-8 relative group hover:border-acid transition-colors">
                <div className="absolute top-4 right-4 font-display font-black text-7xl text-steel group-hover:text-acid/30 transition-colors leading-none">
                  {s.n}
                </div>
                <s.icon className="size-10 text-acid mb-6" strokeWidth={1.5} />
                <h3 className="font-display font-black text-2xl text-foreground mb-3 uppercase">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed lowercase">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-10 py-24 bg-card border-t-2 border-steel relative overflow-hidden">
        <div className="absolute inset-0 bg-stripes opacity-10 pointer-events-none" />
        <div className="max-w-[1400px] mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-3 border-2 border-acid bg-acid/10 text-acid px-3 py-1 mb-6 font-bold text-xs uppercase tracking-widest">
            [+] FREE TO ENTER
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl uppercase tracking-tighter text-foreground mb-6">
            Drop The Coin.<br />
            <span className="text-magenta">Take The Pot.</span>
          </h2>
          <Link
            href="/register"
            className="inline-block bg-acid text-black font-display font-black text-xl px-10 py-5 border-2 border-acid shadow-arcade hover:shadow-none hover:translate-x-1.5 hover:translate-y-1.5 transition-all uppercase mt-4"
          >
            Initialize Operator [&gt;]
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Index;
