// src/components/philosophy.tsx

const principles = [
  {
    title: "ANTI_VIBE_CODING",
    description:
      "We don't build based on trends or what's popular on Twitter. Every line of code traces back to a functional requirement. If it doesn't serve the user or the system, it doesn't ship, no exceptions.",
  },
  {
    title: "RESOURCE_MINIMALISM",
    description:
      "Cloud waste and technical debt are the silent killers of early-stage companies. We architect for the smallest viable footprint, normalized schemas, lean frontend and infra that scales without dragging cost along with it.",
  },
  {
    title: "AI_AUGMENTATION",
    description:
      "We use AI to eliminate the mechanical work boilerplate, test scaffolding, documentation. That buys back the hours we reinvest into the architecture decisions that actually determine whether your product survives production.",
  },
  {
    title: "RADICAL_SIMPLICITY",
    description:
      "Over-engineered systems are a liability disguised as ambition. We write small, single-purpose functions with strict type contracts. The standard we hold ourselves to: your next engineer can read it without a two-hour onboarding call.",
  },
  {
    title: "NO_WRAPPER_POLICY",
    description:
      "We've watched the market flood with GPT wrappers sold as products. We build the actual layer beneath custom inference pipelines, retrieval systems, and model integrations that do something the off-the-shelf API call simply cannot.",
  },
  {
    title: "HARD_PROBLEMS_ONLY",
    description:
      "Most agencies fail when the problem gets hard and that's exactly when we start. We take on the builds others handed back: tight deadlines, complex architecture, and zero room for guesswork.",
  },
  {
    title: "FULL_STACK_OWNERSHIP",
    description:
      "We don't hand off. From schema design to mobile UI to deployment pipeline, the same engineering context runs through the entire build. No translation layer between a backend team and a frontend team, just the system and the people who understand all of it.",
  },
  {
    title: "ZERO_TECHNICAL_DEBT_TOLERANCE",
    description:
      "Every shortcut you take in month one costs couple of days in month six. We document the decisions that matter, write tests for the paths that break things, and resist the pressure to ship something we'd be embarrassed to open six months later.",
  },
  {
    title: "CLIENT_ZERO_MENTALITY",
    description:
      "We treat your users like they're our users. That means we push back on features that add complexity without value, flag decisions that will hurt retention, and care about outcomes. NOT just delivery.",
  },
];

export function Philosophy() {
  return (
    <section id="philosophy" className="py-24 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12">
          {/* Left Side: The Manifesto */}
          <div className="md:col-span-5">
            <div className="sticky top-24">
              <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-[0.3em] mb-4">
                {"// EXECUTION_MEMO_001"}
              </div>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase leading-none mb-6">
                Our <br />
                Philosophy.
              </h2>
              <p className="text-muted-foreground leading-relaxed max-w-sm">
                Fatebound Labs exists to bridge the gap between <b>it works</b>{" "}
                and <b>it&apos;s engineered</b>. In a world of prompt-engineered
                junk, we double down on the fundamentals.
              </p>
            </div>
          </div>

          {/* Right Side: The Principles */}
          <div className="md:col-span-7 space-y-12">
            {principles.map((item, index) => (
              <div
                key={index}
                className="group border-b border-border/50 pb-8 last:border-0"
              >
                <div className="flex items-start gap-4 md:gap-6">
                  {/* Prevent the number from shrinking on small screens */}
                  <span className="font-mono text-xs text-muted-foreground mt-1 shrink-0">
                    0{index + 1}
                  </span>

                  {/* Wrapping both Title and Description in one div 
            ensures they stack vertically while staying to 
            the right of the index number.
        */}
                  <div className="flex flex-col">
                    <h3 className="text-xl font-bold tracking-tight mb-3 group-hover:text-primary transition-colors uppercase">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
