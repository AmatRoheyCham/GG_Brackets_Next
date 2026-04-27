"use client";

import { useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { SectionHeader } from "@/components/section-header";
import { TournamentCard } from "@/components/tournament-card";
import { tournaments, games } from "@/data/mock";
import { Search } from "lucide-react";

const regions = ["ALL", "GLOBAL", "NA EAST", "EU WEST", "APAC", "SA"];
const statusFilters = ["ALL", "LIVE", "OPEN", "UPCOMING"] as const;

const TournamentsPage = () => {
  const [region, setRegion] = useState("ALL");
  const [status, setStatus] = useState<(typeof statusFilters)[number]>("ALL");
  const [game, setGame] = useState("ALL");
  const [q, setQ] = useState("");

  const filtered = tournaments.filter((t) => {
    if (region !== "ALL" && t.region !== region) return false;
    if (status !== "ALL" && t.status.toUpperCase() !== status) return false;
    if (game !== "ALL" && t.game !== game) return false;
    if (q && !t.name.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <SiteLayout>
      <section className="px-6 lg:px-10 py-12 border-b-2 border-steel bg-card">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">// DIRECTORY</div>
          <h1 className="font-display font-black text-5xl md:text-6xl uppercase tracking-tighter mb-2">All Brackets</h1>
          <p className="text-muted-foreground lowercase max-w-2xl">browse every sanctioned competition across the global circuit. filter by region, status, or title.</p>
        </div>
      </section>

      <section className="px-6 lg:px-10 py-8 border-b-2 border-steel">
        <div className="max-w-[1400px] mx-auto flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="SEARCH BRACKETS..."
              className="w-full bg-card border-2 border-steel pl-10 pr-4 py-2.5 text-sm uppercase tracking-wider focus:border-acid outline-none placeholder:text-muted-foreground"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {statusFilters.map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`px-3 py-2 border-2 text-xs font-bold uppercase tracking-widest transition-colors ${
                  status === s ? "border-acid bg-acid text-black" : "border-steel hover:border-foreground"
                }`}
              >
                [{s}]
              </button>
            ))}
          </div>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="bg-card border-2 border-steel px-3 py-2.5 text-xs font-bold uppercase tracking-widest focus:border-acid outline-none"
          >
            {regions.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <select
            value={game}
            onChange={(e) => setGame(e.target.value)}
            className="bg-card border-2 border-steel px-3 py-2.5 text-xs font-bold uppercase tracking-widest focus:border-acid outline-none"
          >
            <option>ALL</option>
            {games.map((g) => (
              <option key={g.id}>{g.name}</option>
            ))}
          </select>
        </div>
      </section>

      <section className="px-6 lg:px-10 py-16">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeader
            eyebrow={`SHOWING ${filtered.length} OF ${tournaments.length}`}
            title="Active Fronts"
          />
          {filtered.length === 0 ? (
            <div className="border-2 border-dashed border-steel p-16 text-center text-muted-foreground uppercase tracking-widest">
              [ NO_RESULTS ] // RECONFIGURE FILTERS
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filtered.map((t) => (
                <TournamentCard key={t.id} t={t} />
              ))}
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
};

export default TournamentsPage;
