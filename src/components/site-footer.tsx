export const SiteFooter = () => {
  return (
    <footer className="border-t-2 border-steel bg-card">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-12 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="size-3 bg-acid" />
            <span className="font-display font-black text-xl tracking-widest">
              NEXUS_CORE<span className="text-magenta">//</span>
            </span>
          </div>
          <p className="text-xs text-muted-foreground max-w-xs uppercase leading-relaxed">
            Tier-1 tournament infrastructure. Drop a coin. Initialize the sequence. Take what's yours.
          </p>
        </div>
        {[
          { title: "Platform", items: ["Brackets", "Leaderboards", "Armory", "Live Now"] },
          { title: "Operators", items: ["Sign In", "Register", "Dashboard", "Profile"] },
          { title: "Protocol", items: ["Rules", "API Docs", "Press Kit", "Status"] },
        ].map((col) => (
          <div key={col.title}>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-3 font-bold">
              [{col.title}]
            </div>
            <ul className="space-y-2">
              {col.items.map((i) => (
                <li key={i} className="text-xs uppercase tracking-wide hover:text-acid cursor-pointer transition-colors">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-steel">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-4 flex justify-between items-center text-[10px] uppercase tracking-widest text-muted-foreground">
          <span>© 2024 NEXUS_CORE_INDUSTRIES</span>
          <span>v2.4.0 // BUILD_884A</span>
        </div>
      </div>
    </footer>
  );
};
