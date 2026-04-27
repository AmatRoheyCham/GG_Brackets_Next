import Link from "next/link";
import { NavLink } from "@/components/NavLink";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "/", label: "Lobby" },
  { href: "/tournaments", label: "Brackets" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/admin", label: "Admin" },
];

export const SiteHeader = () => {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-steel bg-background/90 backdrop-blur-md">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 lg:px-10 h-16">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="size-3 bg-acid shadow-[0_0_10px_hsl(var(--acid))] animate-flicker" />
            <span className="font-display font-black text-xl tracking-widest">
              NEXUS_CORE<span className="text-magenta">//</span>
            </span>
          </Link>
          <nav className="hidden lg:flex gap-1 text-xs font-bold uppercase">
            {links.map((l) => (
              <NavLink
                key={l.href}
                href={l.href}
                end={l.href === "/"}
                className="px-3 py-2 text-muted-foreground hover:text-foreground transition-colors tracking-wider"
                activeClassName="!text-acid"
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 text-[10px] tracking-widest text-muted-foreground border border-border px-2 py-1">
            <span className="size-1.5 bg-acid rounded-full animate-pulse" /> 142,884 ONLINE
          </div>
          <ThemeToggle />
          <Link
            href="/login"
            className="text-xs font-bold uppercase tracking-widest px-4 py-2 border-2 border-steel hover:border-acid hover:text-acid transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="hidden sm:inline-flex text-xs font-bold uppercase tracking-widest px-4 py-2 bg-acid text-black hover:bg-acid/90 transition-colors"
          >
            Connect [+]
          </Link>
        </div>
      </div>
    </header>
  );
};
