"use client";

import { scrollToSection } from "@/helper";

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 h-16 flex justify-between items-center">
        <div className="font-bold tracking-tighter text-foreground text-lg font-mono">
          FATEBOUND_LABS [v.1.0]
        </div>
        <div className="flex gap-8 text-sm font-mono tracking-widest uppercase">
          <button
            className="cursor-pointer hover:text-foreground transition-colors"
            onClick={() => scrollToSection("logs")}
          >
            /Logs
          </button>
          <button
            className="cursor-pointer hover:text-foreground transition-colors"
            onClick={() => scrollToSection("contact")}
          >
            /Connect
          </button>
        </div>
      </div>
    </nav>
  );
};
