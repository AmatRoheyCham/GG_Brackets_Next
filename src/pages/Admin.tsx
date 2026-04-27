import { SiteLayout } from "@/components/site-layout";
import { SectionHeader } from "@/components/section-header";
import { tournaments, leaderboard } from "@/data/mock";
import { StatusBadge } from "@/components/status-badge";
import { Users, Trophy, DollarSign, Activity, Plus, Send, Ban, Shield } from "lucide-react";

const AdminPage = () => {
  return (
    <SiteLayout>
      <section className="px-6 lg:px-10 py-10 border-b-2 border-steel bg-card">
        <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-magenta mb-2 animate-pulse">// SYS_ADMIN // CLEARANCE_LVL_9</div>
            <h1 className="font-display font-black text-5xl uppercase tracking-tighter">Control Deck</h1>
          </div>
          <div className="flex gap-3">
            <button className="bg-card border-2 border-steel px-5 py-3 font-bold text-xs uppercase tracking-widest hover:border-cyan hover:text-cyan flex items-center gap-2">
              <Send className="size-3.5" /> Broadcast
            </button>
            <button className="bg-acid text-black px-5 py-3 font-display font-black text-sm uppercase border-2 border-acid shadow-arcade-sm hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex items-center gap-2">
              <Plus className="size-4" /> New Bracket
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 lg:px-10 py-10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-px bg-steel border-2 border-steel">
          {[
            { i: Users, l: "OPERATORS", v: "142,884", d: "+2.4% / 24h", c: "text-acid" },
            { i: Trophy, l: "BRACKETS", v: "1,288", d: "42 LIVE NOW", c: "text-magenta" },
            { i: DollarSign, l: "BOUNTIES YTD", v: "$4.2M", d: "+$182K WK", c: "text-cyan" },
            { i: Activity, l: "MATCHES TODAY", v: "8,442", d: "67% AVG WIN", c: "text-foreground" },
          ].map((s) => (
            <div key={s.l} className="bg-background p-6 relative group hover:bg-card transition-colors">
              <s.i className={`size-5 ${s.c} mb-4`} />
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{s.l}</div>
              <div className={`font-display font-black text-3xl tabular-nums ${s.c}`}>{s.v}</div>
              <div className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest">{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 lg:px-10 py-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Tournaments mgmt */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <SectionHeader
                eyebrow="MANAGEMENT // CRUD"
                title="Bracket Operations"
                action={
                  <button className="text-xs uppercase tracking-widest text-acid hover:text-foreground font-bold">
                    [VIEW ALL]
                  </button>
                }
              />
              <div className="bg-card border-2 border-steel">
                <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b-2 border-steel text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                  <div className="col-span-5">EVENT</div>
                  <div className="col-span-2">STATUS</div>
                  <div className="col-span-2 text-right">TEAMS</div>
                  <div className="col-span-2 text-right">BOUNTY</div>
                  <div className="col-span-1 text-right">ACT</div>
                </div>
                {tournaments.map((t) => (
                  <div key={t.id} className="grid grid-cols-12 gap-4 px-5 py-4 border-b border-steel last:border-0 hover:bg-background transition-colors text-sm uppercase items-center">
                    <div className="col-span-5">
                      <div className="font-display font-bold truncate">{t.name}</div>
                      <div className="text-[10px] text-muted-foreground">{t.format} // {t.organizer}</div>
                    </div>
                    <div className="col-span-2">
                      <StatusBadge status={t.status} className="!shadow-none !text-[9px] !px-2 !py-0.5" />
                    </div>
                    <div className="col-span-2 text-right tabular-nums">{t.slots.taken}/{t.slots.total}</div>
                    <div className="col-span-2 text-right font-display font-black text-acid tabular-nums">{t.prize}</div>
                    <div className="col-span-1 text-right">
                      <button className="text-cyan hover:text-acid text-xs font-bold">[•••]</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Engagement chart */}
            <div>
              <SectionHeader eyebrow="TELEMETRY // 7 DAY" title="Engagement Metrics" />
              <div className="bg-card border-2 border-steel p-6">
                <div className="flex items-end justify-between gap-2 h-48 mb-3">
                  {[42, 58, 71, 49, 88, 94, 76].map((v, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                      <div className="text-[10px] tabular-nums text-acid opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                        {v}K
                      </div>
                      <div
                        className="w-full bg-gradient-to-t from-magenta to-acid border-t-2 border-acid hover:from-acid hover:to-cyan transition-colors"
                        style={{ height: `${v}%` }}
                      />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-2 text-[10px] uppercase tracking-widest text-muted-foreground text-center">
                  {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d) => (
                    <div key={d}>{d}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* User mgmt + announcement */}
          <aside className="space-y-8">
            <div>
              <SectionHeader eyebrow="USER OPS" title="Recent Operators" />
              <div className="bg-card border-2 border-steel">
                {leaderboard.slice(0, 5).map((p) => (
                  <div key={p.rank} className="px-4 py-3 border-b border-steel last:border-0 flex items-center gap-3 hover:bg-background transition-colors">
                    <div className="size-8 bg-background border border-steel flex items-center justify-center text-[10px] font-bold text-acid shrink-0">
                      {p.name.slice(0, 2)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-sm uppercase truncate">{p.name}</div>
                      <div className="text-[10px] text-muted-foreground uppercase">ELO {p.elo} // {p.region}</div>
                    </div>
                    <button className="text-magenta hover:text-foreground" aria-label="Ban">
                      <Ban className="size-4" />
                    </button>
                    <button className="text-cyan hover:text-foreground" aria-label="Promote">
                      <Shield className="size-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border-2 border-steel p-5">
              <div className="font-display font-black uppercase tracking-widest text-sm mb-4 flex items-center gap-2">
                <Send className="size-4 text-magenta" /> Broadcast Channel
              </div>
              <textarea
                rows={4}
                placeholder="// COMPOSE PLATFORM-WIDE BROADCAST..."
                className="w-full bg-background border-2 border-steel p-3 text-sm uppercase tracking-wide focus:border-acid outline-none resize-none placeholder:text-muted-foreground"
              />
              <div className="flex justify-between items-center mt-3">
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">REACH: 142,884</span>
                <button className="bg-magenta text-white px-4 py-2 font-display font-black text-xs uppercase tracking-widest border-2 border-magenta shadow-arcade-sm hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
                  Transmit [&gt;]
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
};

export default AdminPage;
