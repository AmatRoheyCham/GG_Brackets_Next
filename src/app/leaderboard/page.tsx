"use client";

import { useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { SectionHeader } from "@/components/section-header";
import { leaderboard } from "@/data/mock";
import { TrendingDown, TrendingUp, Minus } from "lucide-react";

const LeaderboardPage = () => {
  const [region, setRegion] = useState("ALL");
  const filtered = region === "ALL" ? leaderboard : leaderboard.filter((p) => p.region === region);

  return (
    <SiteLayout>
      <section className="px-6 lg:px-10 py-12 border-b-2 border-steel bg-card">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">// GLOBAL LADDER</div>
          <h1 className="font-display font-black text-5xl md:text-6xl uppercase tracking-tighter">Operator Rankings</h1>
        </div>
      </section>

      <section className="px-6 lg:px-10 py-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-wrap gap-2 mb-8">
            {["ALL", "NA", "EU", "APAC", "SA"].map((r) => (
              <button
                key={r}
                onClick={() => setRegion(r)}
                className={`px-4 py-2 border-2 text-xs font-bold uppercase tracking-widest transition-colors ${
                  region === r ? "border-acid bg-acid text-black" : "border-steel hover:border-foreground"
                }`}
              >
                [{r}]
              </button>
            ))}
          </div>

          <SectionHeader eyebrow={`${filtered.length} OPERATORS // SEASON 04`} title="Top Operators" />

          {/* Podium */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {filtered.slice(0, 3).map((p, i) => {
              const colors = ["bg-acid text-black", "bg-cyan text-black", "bg-magenta text-white"];
              return (
                <div key={p.rank} className="bg-card border-2 border-steel p-6 relative group hover:border-acid transition-colors">
                  <div className={`absolute -top-3 -left-3 ${colors[i]} font-display font-black text-sm px-3 py-1 uppercase shadow-arcade-sm`}>
                    RANK_{String(p.rank).padStart(2, "0")}
                  </div>
                  <div className="size-16 bg-background border-2 border-steel mb-4 flex items-center justify-center font-display font-black text-xl text-acid">
                    {p.name.slice(0, 2)}
                  </div>
                  <div className="font-display font-black text-2xl uppercase mb-1">{p.name}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest mb-4">{p.team} // {p.region}</div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t-2 border-steel">
                    <div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-widest">ELO</div>
                      <div className="font-display font-black text-2xl text-acid tabular-nums">{p.elo}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-widest">WINS</div>
                      <div className="font-display font-black text-2xl text-foreground tabular-nums">{p.wins}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Full table */}
          <div className="bg-card border-2 border-steel">
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b-2 border-steel text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
              <div className="col-span-1">RNK</div>
              <div className="col-span-4">OPERATOR</div>
              <div className="col-span-3 hidden md:block">CLAN</div>
              <div className="col-span-1 hidden md:block">RGN</div>
              <div className="col-span-2 text-right">ELO</div>
              <div className="col-span-1 text-right">Δ</div>
            </div>
            {filtered.map((p) => (
              <div key={p.rank} className="grid grid-cols-12 gap-4 px-5 py-4 border-b border-steel last:border-0 hover:bg-background transition-colors text-sm uppercase items-center">
                <div className="col-span-1 font-display font-black text-xl tabular-nums">
                  {String(p.rank).padStart(2, "0")}
                </div>
                <div className="col-span-4 flex items-center gap-3">
                  <div className="size-9 bg-background border border-steel flex items-center justify-center text-[10px] font-bold text-acid shrink-0">
                    {p.name.slice(0, 2)}
                  </div>
                  <span className="font-bold truncate">{p.name}</span>
                </div>
                <div className="col-span-3 hidden md:block text-muted-foreground">{p.team}</div>
                <div className="col-span-1 hidden md:block text-muted-foreground text-xs">{p.region}</div>
                <div className="col-span-2 text-right font-display font-black text-acid tabular-nums">{p.elo}</div>
                <div className="col-span-1 flex justify-end items-center">
                  {p.change > 0 ? (
                    <span className="flex items-center gap-1 text-acid text-xs font-bold tabular-nums">
                      <TrendingUp className="size-3" />+{p.change}
                    </span>
                  ) : p.change < 0 ? (
                    <span className="flex items-center gap-1 text-magenta text-xs font-bold tabular-nums">
                      <TrendingDown className="size-3" />{p.change}
                    </span>
                  ) : (
                    <Minus className="size-3 text-muted-foreground" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default LeaderboardPage;
