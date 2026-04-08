// src/components/project-logs.tsx

const projects = [
  {
    id: "01",
    name: "SEMAHIRE",
    status: "BETA_LIVE",
    tech: "Next.js // Supabase // Express // Typescript // CloudFlare // Paddle",
    description: "Semantic job platform for high-signal hiring.",
    link: "https://semahire.com",
  },
  // {
  //   id: "02",
  //   name: "KNOW_YOUR_PLATE",
  //   status: "STABLE",
  //   tech: "React // Node.js // NutritionAPI",
  //   description: "Precision nutrition tracking and recipe engine.",
  //   link: "#",
  // },
  // {
  //   id: "03",
  //   name: "SISHIR_TRACKER",
  //   status: "ARCHIVED",
  //   tech: "TypeScript // Leaflet // Real-time Data",
  //   description: "Satellite route visualization and coordinate mapping.",
  //   link: "#",
  // },
];

export function ProjectLogs() {
  return (
    <section id="logs" className="py-24 border-t border-border bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12 border-b border-border pb-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tighter uppercase">
              /Project_Logs
            </h2>
            <p className="text-xs font-mono text-muted-foreground mt-2">
              TOTAL_RECORDS: {projects.length}
            </p>
          </div>
          <div className="hidden md:block text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
            Sort: Newest_First
          </div>
        </div>

        {/* The "Table" Head */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-2 text-[10px] font-mono text-muted-foreground uppercase tracking-widest border-b border-border/50 mb-4">
          <div className="col-span-1">ID</div>
          <div className="col-span-3">Project_Name</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-4">Stack_Architecture</div>
          <div className="col-span-2 text-right">Action</div>
        </div>

        {/* Project Rows */}
        <div className="space-y-1">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 px-4 py-6 border border-transparent hover:border-border hover:bg-white/[0.02] transition-all cursor-crosshair"
            >
              <div className="col-span-1 font-mono text-xs text-muted-foreground group-hover:text-foreground">
                [{project.id}]
              </div>
              <div className="col-span-3 font-bold text-lg tracking-tight uppercase">
                {project.name}
              </div>
              <div className="col-span-2 flex items-center">
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 border ${
                    project.status === "BETA_LIVE"
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <div className="col-span-4 flex flex-col justify-center">
                <p className="text-xs font-mono text-muted-foreground mb-1">
                  {project.tech}
                </p>
                <p className="text-sm text-foreground/70 hidden md:block">
                  {project.description}
                </p>
              </div>
              <div className="col-span-2 text-right flex items-center justify-end">
                <a
                  target="_blank"
                  href={project.link}
                  className="text-[10px] font-mono border border-border px-3 py-1 hover:bg-foreground hover:text-background transition-all uppercase"
                >
                  View
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
