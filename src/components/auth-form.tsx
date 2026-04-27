"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import heroArena from "@/assets/hero-arena.jpg";

interface Props {
  mode: "login" | "register";
}

const AuthPage = ({ mode }: Props) => {
  const router = useRouter();
  const [touched, setTouched] = useState(false);
  const isLogin = mode === "login";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-dvh grid grid-cols-1 lg:grid-cols-2 bg-background text-foreground">
      {/* Visual side */}
      <div className="hidden lg:flex relative bg-card border-r-2 border-steel overflow-hidden flex-col p-10 justify-between">
        <div className="absolute inset-0">
          <img src={heroArena.src} alt="" className="w-full h-full object-cover grayscale contrast-125 opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-br from-magenta/30 via-transparent to-cyan/20" />
          <div className="absolute inset-0 bg-stripes opacity-10" />
        </div>
        <Link href="/" className="relative z-10 flex items-center gap-3">
          <div className="size-3 bg-acid animate-flicker" />
          <span className="font-display font-black text-xl tracking-widest">
            NEXUS_CORE<span className="text-magenta">//</span>
          </span>
        </Link>
        <div className="relative z-10">
          <div className="text-[10px] uppercase tracking-widest text-acid mb-4 animate-pulse">// AUTH PROTOCOL ACTIVE</div>
          <h2 className="font-display font-black text-5xl xl:text-6xl uppercase tracking-tighter leading-[0.9] drop-shadow-[3px_3px_0_hsl(var(--magenta))]">
            {isLogin ? "Welcome back, operator." : "Initialize your callsign."}
          </h2>
          <p className="mt-6 text-muted-foreground max-w-md lowercase">
            {isLogin
              ? "your loadout is calibrated. brackets are warm. drop the coin and continue the sequence."
              : "claim a unique handle. bind your accounts. start climbing the global ladder."}
          </p>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-px bg-steel border-2 border-steel">
          {[
            { l: "OPERATORS", v: "142,884" },
            { l: "BOUNTIES", v: "$4.2M" },
            { l: "BRACKETS", v: "1,288" },
          ].map((s) => (
            <div key={s.l} className="bg-background p-3">
              <div className="text-[9px] uppercase tracking-widest text-muted-foreground">{s.l}</div>
              <div className="font-display font-black text-lg text-acid tabular-nums">{s.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Form side */}
      <div className="flex flex-col p-6 lg:p-12">
        <div className="flex justify-between items-center mb-12">
          <Link href="/" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-acid">
            [ &lt; RETURN_HOME ]
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex-1 flex items-center justify-center">
          <form onSubmit={handleSubmit} className="w-full max-w-md">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
              // {isLogin ? "AUTH_SEQUENCE" : "REGISTRATION_PROTOCOL"}
            </div>
            <h1 className="font-display font-black text-4xl uppercase tracking-tighter mb-2">
              {isLogin ? "Sign In" : "Create Operator"}
            </h1>
            <p className="text-muted-foreground text-sm lowercase mb-8">
              {isLogin ? "drop your credentials to continue." : "claim your handle. it's free."}
            </p>

            <div className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold block mb-2">CALLSIGN</label>
                  <input
                    required
                    onBlur={() => setTouched(true)}
                    placeholder="e.g. 0xNULL_V0ID"
                    className="w-full bg-card border-2 border-steel px-4 py-3 uppercase tracking-wide focus:border-acid outline-none transition-colors"
                  />
                </div>
              )}
              <div>
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold block mb-2">EMAIL</label>
                <input
                  required
                  type="email"
                  onBlur={() => setTouched(true)}
                  placeholder="operator@nexus.gg"
                  className="w-full bg-card border-2 border-steel px-4 py-3 lowercase tracking-wide focus:border-acid outline-none transition-colors"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold block mb-2">PASSCODE</label>
                <input
                  required
                  type="password"
                  minLength={8}
                  onBlur={() => setTouched(true)}
                  placeholder="••••••••"
                  className="w-full bg-card border-2 border-steel px-4 py-3 focus:border-acid outline-none transition-colors"
                />
                {touched && (
                  <div className="text-[10px] text-acid mt-2 uppercase tracking-widest flex items-center gap-2">
                    <span className="size-1.5 bg-acid rounded-full" /> CIPHER STRENGTH: OPTIMAL
                  </div>
                )}
              </div>

              {isLogin && (
                <div className="flex justify-between text-[10px] uppercase tracking-widest">
                  <label className="flex items-center gap-2 cursor-pointer text-muted-foreground hover:text-foreground">
                    <input type="checkbox" className="accent-acid" /> KEEP_SESSION
                  </label>
                  <a href="#" className="text-acid hover:text-magenta transition-colors">FORGOT_KEY?</a>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-acid text-black font-display font-black text-lg py-4 border-2 border-acid shadow-arcade hover:shadow-none hover:translate-x-1.5 hover:translate-y-1.5 transition-all uppercase mt-2"
              >
                {isLogin ? "Initialize [>]" : "Deploy Operator [+]"}
              </button>

              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px bg-steel" />
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">OR_BIND_ACCOUNT</span>
                <div className="flex-1 h-px bg-steel" />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {["DISCORD", "STEAM", "EPIC"].map((p) => (
                  <button
                    key={p}
                    type="button"
                    className="border-2 border-steel py-3 text-xs font-bold uppercase tracking-widest hover:border-cyan hover:text-cyan transition-colors"
                  >
                    {p}
                  </button>
                ))}
              </div>

              <div className="text-center text-xs uppercase tracking-widest text-muted-foreground mt-6">
                {isLogin ? "NO ACCOUNT? " : "ALREADY ENLISTED? "}
                <Link href={isLogin ? "/register" : "/login"} className="text-acid hover:text-magenta">
                  {isLogin ? "[REGISTER]" : "[SIGN_IN]"}
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
