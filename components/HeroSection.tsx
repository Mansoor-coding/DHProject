"use client";
import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    setTimeout(() => {
      el.style.transition = "opacity 1s ease, transform 1s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 80);
  }, []);

  return (
    <section className="relative flex flex-col items-center justify-center px-6 overflow-hidden bg-bg"
      style={{ minHeight: "100svh", paddingTop: "80px", paddingBottom: "80px" }}>
      {/* subtle grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(#C8B89A 1px, transparent 1px), linear-gradient(90deg, #C8B89A 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(143,175,140,0.07) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 flex flex-col items-center text-center w-full max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-8" style={{ background: "#C8B89A" }} />
          <span className="font-mono text-xs tracking-[0.2em] uppercase" style={{ color: "#C8B89A" }}>
            Digital Humanities · Essay No. 01
          </span>
          <span className="h-px w-8" style={{ background: "#C8B89A" }} />
        </div>

        <h1 ref={titleRef} className="font-serif leading-[1.05] mb-4"
          style={{ fontSize: "clamp(3rem, 9vw, 6.5rem)", color: "#EDE8DF" }}>
          <em>Curating Calm</em>
        </h1>

        <p className="font-sans font-light tracking-[0.03em] mb-6"
          style={{ fontSize: "clamp(1.1rem, 3vw, 1.6rem)", color: "#8A8478" }}>
          A Visual Analysis of Slow Living on Instagram &amp; Beyond
        </p>

        <p className="font-light leading-[1.9] mb-8 max-w-lg"
          style={{ color: "#6A6460", fontSize: "clamp(0.95rem, 2vw, 1.05rem)" }}>
          Across ten accounts, a grammar of calm emerges — golden light, stone
          surfaces, unhurried hands. This essay maps the visual vocabulary of
          slow living as a curated aesthetic practice.
        </p>

        <div className="flex flex-wrap justify-center gap-2">
          {["10 Accounts", "5 Categories", "Instagram + YouTube"].map((tag) => (
            <span key={tag} className="px-4 py-1.5 rounded-full font-mono"
              style={{ fontSize: "clamp(0.65rem, 1.5vw, 0.75rem)", border: "1px solid rgba(200,184,154,0.3)", color: "#C8B89A" }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      <button
        onClick={() => document.getElementById("roster")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40 hover:opacity-80 transition-opacity"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[10px] tracking-widest" style={{ color: "#C8B89A" }}>SCROLL</span>
        <ChevronDown className="w-4 h-4 animate-bounce" style={{ color: "#C8B89A" } as React.CSSProperties} />
      </button>
    </section>
  );
}