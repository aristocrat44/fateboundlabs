// src/components/hero.tsx
"use client";
import { scrollToSection } from "@/helper";

export function Hero() {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      <div className="container px-6 mx-auto">
        <div className="max-w-4xl">
          {/* System Status */}
          <div className="flex items-center gap-3 mb-10 text-[10px] tracking-[0.2em] text-muted-foreground uppercase font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-foreground opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            System_Status: Operational // No_Vibe_Coding_Detected
          </div>

          <h1 className="text-4xl md:text-7xl font-bold tracking-tighter leading-[0.9] mb-10 text-foreground uppercase">
            Engineering for the <br />
            <span className="animate-pulse italic text-2xl md:text-5xl text-[#a1a1aa] font-sans tracking-tight">
              Era of Noise.
            </span>
          </h1>

          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-8 space-y-6">
              <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground border-l-2 border-border pl-6 italic">
                Fatebound Labs is a specialized studio that cuts through the AI
                hype. We steer clear of “vibe coding” and unnecessary
                “over-engineering”. We solve problems with simplicity and
                iterate as we build.
              </p>

              <p className="text-lg text-muted-foreground/80 max-w-2xl leading-relaxed">
                We use AI to accelerate delivery, not to replace thinking. By
                minimizing production bloat and sticking to core engineering, we
                save costs and ship faster. No generic wrappers. No fluff.
              </p>
            </div>

            <div className="md:col-span-4 space-y-4 pt-2">
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground border-b border-border pb-2 font-mono">
                Core_Principles
              </div>
              <ul className="space-y-2 text-xs font-mono">
                <li className="flex justify-between text-muted-foreground hover:text-foreground transition-colors">
                  <span>[01]</span> <span>SIMPLICITY_FIRST</span>
                </li>
                <li className="flex justify-between text-muted-foreground hover:text-foreground transition-colors">
                  <span>[02]</span> <span>TYPE_SAFE_ONLY</span>
                </li>
                <li className="flex justify-between text-muted-foreground hover:text-foreground transition-colors">
                  <span>[03]</span> <span>RESOURCE_MINIMALISM</span>
                </li>
                <li className="flex justify-between text-muted-foreground hover:text-foreground transition-colors">
                  <span>[04]</span> <span>RAPID_ITERATION</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap gap-4">
            <button
              onClick={() => scrollToSection("contact")}
              className="cursor-pointer bg-foreground text-background hover:bg-[#ccc] px-10 py-4 font-bold text-sm transition-all uppercase tracking-tighter font-mono text-center"
            >
              Initiate_Project
            </button>
            <button
              onClick={() => scrollToSection("logs")}
              className="cursor-pointer border border-border hover:bg-white/5 px-10 py-4 font-bold text-sm transition-all uppercase tracking-tighter font-mono text-center"
            >
              Browse_The_Logs
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
