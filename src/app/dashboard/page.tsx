"use client";

import { useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { SectionHeader } from "@/components/section-header";
import { tournaments, liveMatches, playerStats } from "@/data/mock";
import { TournamentCard } from "@/components/tournament-card";
import { Bell, Trophy, Target, Zap, Crosshair } from "lucide-react";

const tabs = ["REGISTERED", "ONGOING", "COMPLETED"] as const;

const DashboardPage = () => {
  const [tab, setTab] = useState<(typeof tabs)[number]>("REGISTERED");

  return (
    <SiteLayout>
      {/* Header strip */}
      <section className="px-6 lg:px-10 py-10 border-b-2 border-steel bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-stripes opacity-5 pointer-events-none" />
        <div className="max-w-[1400px] mx-auto relative z-10 flex flex-wrap items-end justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="size-20 bg-background border-2 border-acid flex items-center justify-center font-display font-black text-2xl text-acid shadow-arcade-acid">
              KV
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                // RANK_{playerStats.rank} // {playerStats.region}
              </div>
              <h1 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tighter">{playerStats.handle}</h1>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-[10px] font-bold uppercase tracking-widest bg-magenta text-white px-2 py-0.5">
                  {playerStats.tier}
                </span>
                <span className="text-xs text-muted-foreground uppercase">ELO {playerStats.elo}</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-steel border-2 border-steel">
            {[
              { l: "WINS", v: playerStats.wins, c: "text-acid" },
              { l: "LOSSES", v: playerStats.losses, c: "text-magenta" },
              { l: "K/D", v: playerStats.kd, c: "text-cyan" },
              { l: "EARNED", v: playerStats.earnings, c: "text-foreground" },
            ].map((s) => (
              <div key={s.l} className="bg-background px-5 py-3">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{s.l}</div>
                <div className={`font-display font-black text-2xl tabular-nums ${s.c}`}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-10 py-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-12">
            {/* Upcoming match callout */}
            <div className="bg-card border-2 border-magenta p-6 relative shadow-arcade-magenta">
              <div className="absolute -top-3 left-4 bg-magenta text-white text-[10px] font-black px-3 py-1 uppercase tracking-widest animate-pulse">
                ◉ NEXT_MATCH IN 02:14:08
              </div>
              <div className="flex items-center justify-between flex-wrap gap-4 mt-2">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">VANGUARD OPS // BO3</div>
                  <h3 className="font-display font-black text-2xl uppercase">PHANTOM_8 vs VOID_RUNNERS</h3>
                  <div className="text-sm text-muted-foreground mt-1 uppercase">NEON_SYNDICATE MAJOR // QUARTERFINAL</div>
                </div>
                <button className="bg-acid text-black font-display font-black px-6 py-3 border-2 border-acid shadow-arcade-sm hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all uppercase text-sm">
                  Check In [&gt;]
                </button>
              </div>
            </div>

            {/* My Tournaments tabs */}
            <div>
              <SectionHeader eyebrow="MY BRACKETS" title="Active Registrations" />
              <div className="flex gap-2 mb-6">
                {tabs.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`px-4 py-2 border-2 text-xs font-bold uppercase tracking-widest transition-colors ${
                      tab === t ? "border-acid bg-acid text-black" : "border-steel hover:border-foreground"
                    }`}
                  >
                    [{t}]
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tournaments.slice(0, 4).map((t) => (
                  <TournamentCard key={t.id} t={t} />
                ))}
              </div>
            </div>

            {/* Match history */}
            <div>
              <SectionHeader eyebrow="LOG // LAST 5" title="Match History" />
              <div className="bg-card border-2 border-steel">
                {liveMatches.concat(liveMatches[0]).slice(0, 5).map((m, i) => {
                  const win = i % 2 === 0;
                  return (
                    <div key={i} className="grid grid-cols-12 gap-4 px-5 py-4 border-b border-steel last:border-0 items-center text-sm uppercase">
                      <div className={`col-span-1 font-display font-black ${win ? "text-acid" : "text-magenta"}`}>
                        {win ? "WIN" : "LOSS"}
                      </div>
                      <div className="col-span-4 font-display font-bold truncate">{m.teamA} vs {m.teamB}</div>
                      <div className="col-span-3 hidden md:block text-muted-foreground text-xs">{m.game}</div>
                      <div className="col-span-2 hidden md:block text-muted-foreground text-xs">{m.map}</div>
                      <div className="col-span-2 text-right font-mono tabular-nums text-foreground">
                        {m.scoreA} - {m.scoreB}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Notifications */}
            <div className="bg-card border-2 border-steel">
              <div className="px-5 py-3 border-b-2 border-steel flex items-center justify-between">
                <div className="flex items-center gap-2 font-display font-black uppercase tracking-widest text-sm">
                  <Bell className="size-4 text-acid" /> Notifications
                </div>
                <span className="bg-magenta text-white text-[10px] font-black px-2 py-0.5">04</span>
              </div>
              {[
                { i: Trophy, t: "BRACKET CONFIRMED", b: "Neon Syndicate Major check-in opens in 2h.", c: "text-acid" },
                { i: Crosshair, t: "MATCH INVITE", b: "VOID_RUNNERS challenged you to a scrim.", c: "text-magenta" },
                { i: Target, t: "RANK UP", b: "Promoted to DIAMOND III. ELO 2844.", c: "text-cyan" },
                { i: Zap, t: "PRIZE PAID", b: "$1,200 disbursed from CIRCUIT-X event.", c: "text-acid" },
              ].map((n, i) => (
                <div key={i} className="px-5 py-4 border-b border-steel last:border-0 hover:bg-background transition-colors flex gap-3">
                  <n.i className={`size-4 mt-0.5 ${n.c} shrink-0`} />
                  <div className="min-w-0">
                    <div className="text-xs font-bold uppercase tracking-widest mb-1">{n.t}</div>
                    <div className="text-xs text-muted-foreground lowercase leading-snug">{n.b}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick stats */}
            <div className="bg-card border-2 border-steel p-5">
              <div className="font-display font-black uppercase tracking-widest text-sm mb-4">// SEASON STATS</div>
              {[
                { l: "WIN RATE", v: "67%", w: "67%" },
                { l: "AVG MATCH", v: "32m", w: "80%" },
                { l: "TOURNAMENT %", v: "44%", w: "44%" },
              ].map((s) => (
                <div key={s.l} className="mb-4 last:mb-0">
                  <div className="flex justify-between text-xs uppercase tracking-widest mb-1">
                    <span className="text-muted-foreground">{s.l}</span>
                    <span className="font-bold tabular-nums text-acid">{s.v}</span>
                  </div>
                  <div className="h-1.5 bg-background border border-steel">
                    <div className="h-full bg-acid" style={{ width: s.w }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Achievements */}
            <div className="bg-card border-2 border-steel p-5">
              <div className="font-display font-black uppercase tracking-widest text-sm mb-4">// ACHIEVEMENTS</div>
              <div className="grid grid-cols-3 gap-2">
                {["FIRST_BLOOD", "ACE", "TRIPLE", "CLUTCH", "SWEEP", "MVP"].map((a, i) => (
                  <div key={a} className={`aspect-square border-2 flex items-center justify-center text-[9px] font-black uppercase tracking-widest text-center p-1 ${i < 4 ? "border-acid text-acid bg-acid/10" : "border-steel text-muted-foreground"}`}>
                    {a}
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
};

export default DashboardPage;
