// src/app/page.tsx

import { Connect } from "@/components/connect";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Philosophy } from "@/components/pholisophy";
import { ProjectLogs } from "@/components/project-logs";

export default function HomePage() {
  return (
    <main className="min-h-screen selection:bg-foreground selection:text-background">
      {/* Global Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Project Logs */}
      <ProjectLogs />
      <Philosophy />
      <Connect />

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6 text-[10px] font-mono text-muted-foreground">
        <div className="container mx-auto flex justify-between uppercase tracking-[0.3em]">
          <span>© 2026 Fatebound Labs // All rights reserved</span>
          <span>LATENCY: 12ms</span>
        </div>
      </footer>
    </main>
  );
}
