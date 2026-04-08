"use client";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

export function Connect() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const containerRef = useRef<HTMLParagraphElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const text = "// READY_TO_INITIATE_PROJECT_WITH_US?";
    const el = containerRef.current;

    const buildSpans = () => {
      el.textContent = "";
      const chars = text.split("").map((char) => {
        const span = document.createElement("span");
        span.textContent = char;
        span.style.opacity = "0";
        el.appendChild(span);
        return span;
      });

      const cursor = document.createElement("span");
      cursor.textContent = "█";
      cursor.style.opacity = "1";
      el.appendChild(cursor);

      return { chars, cursor };
    };

    const play = () => {
      gsap.killTweensOf("*");
      const { chars, cursor } = buildSpans();

      gsap.to(chars, {
        opacity: 1,
        duration: 0,
        stagger: 0.04,
      });

      gsap.to(cursor, {
        opacity: 0,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: "steps(1)",
        delay: chars.length * 0.04 + 0.3,
      });
    };

    play();
    const interval = setInterval(play, 5000);

    return () => {
      clearInterval(interval);
      gsap.killTweensOf("*");
    };
  }, []);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
    );
    window.location.href = `mailto:fateboundlabs@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="py-24 border-t border-border bg-foreground/5"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <div className="mb-12">
            <h2 className="text-4xl font-bold tracking-tighter uppercase mb-4">
              /CONNECT
            </h2>
            <p
              ref={containerRef}
              className="text-muted-foreground font-mono text-sm font-semibold"
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 font-mono">
            <div className="group border-b border-border focus-within:border-foreground transition-all">
              <label className="text-[10px] uppercase text-muted-foreground">
                user@fatebound:~$ subject
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-transparent py-2 outline-none text-foreground placeholder:text-muted-foreground/30"
                placeholder="Enter_Subject_Name..."
              />
            </div>

            <div className="group border-b border-border focus-within:border-foreground transition-all">
              <label className="text-[10px] uppercase text-muted-foreground">
                user@fatebound:~$ email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-transparent py-2 outline-none text-foreground placeholder:text-muted-foreground/30"
                placeholder="Enter_Email..."
              />
            </div>

            <div className="group border-b border-border focus-within:border-foreground transition-all">
              <label className="text-[10px] uppercase text-muted-foreground">
                user@fatebound:~$ message
              </label>
              <textarea
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-transparent py-2 outline-none text-foreground placeholder:text-muted-foreground/30 resize-none"
                rows={3}
                placeholder="Describe_Your_Requirements..."
              />
            </div>

            <button
              type="submit"
              className="mt-8 cursor-pointer flex items-center gap-2 border border-foreground px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-foreground hover:text-background transition-all"
            >
              <span>[</span> EXECUTE_COMMAND <span>]</span>
              <span className="animate-pulse">_</span>
            </button>
          </form>
        </div>
        <p className="text-muted-foreground font-mono text-sm font-semibold pt-4">
          Or simply email us at:{" "}
          <a
            href="mailto:fateboundlabs@gmail.com"
            className="text-foreground hover:underline"
          >
            fateboundlabs@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}
