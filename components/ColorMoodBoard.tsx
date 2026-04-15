"use client";
import { accounts, categoryColors, categoryLabels, Category } from "./data";

export default function ColorMoodBoard() {
  const categories = Array.from(new Set(accounts.map((a) => a.category))) as Category[];

  return (
    <section className="py-12 px-4 sm:px-6" style={{ background: "#111110" }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="font-mono text-xs tracking-[0.25em] uppercase mb-3" style={{ color: "#C8B89A" }}>
            § 02 — The Visual Evidence
          </p>
          <h2 className="font-serif leading-tight" style={{ fontSize: "clamp(1.8rem,5vw,3rem)", color: "#EDE8DF" }}>
            Palette &amp; Mood <em style={{ color: "#C8B89A" }}>by Category</em>
          </h2>
          <p className="mt-3 max-w-lg font-light leading-relaxed" style={{ color: "#A09890", fontSize: "clamp(0.9rem,2vw,1rem)" }}>
            Each category clusters around a distinct chromatic identity. Hover swatches to see hex values.
          </p>
        </div>

        <div className="space-y-5">
          {categories.map((cat) => {
            const catAccounts = accounts.filter((a) => a.category === cat);
            const allColors = catAccounts.flatMap((a) => a.palette);
            const color = categoryColors[cat];

            return (
              <div key={cat} className="rounded-2xl p-5 sm:p-6"
                style={{ background: "#1A1A17", border: "1px solid rgba(200,184,154,0.12)" }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: color }} />
                  <h3 className="font-serif text-xl sm:text-2xl" style={{ color: "#EDE8DF" }}>{categoryLabels[cat]}</h3>
                  <span className="font-mono text-xs ml-auto" style={{ color: "#5A5450" }}>
                    {catAccounts.length} creator{catAccounts.length > 1 ? "s" : ""}
                  </span>
                </div>

                {/* Full combined palette strip */}
                <div className="flex h-14 rounded-xl overflow-hidden mb-5">
                  {allColors.map((c, i) => (
                    <div key={i} className="flex-1 relative group/sw" style={{ background: c }}>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/sw:opacity-100 transition-opacity"
                        style={{ background: "rgba(0,0,0,0.5)" }}>
                        <span className="font-mono text-[9px] text-white">{c}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Per account rows */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {catAccounts.map((acc) => (
                    <div key={acc.handle}>
                      <div className="flex gap-1 h-5 rounded overflow-hidden mb-2">
                        {acc.palette.map((c, i) => <div key={i} className="flex-1" style={{ background: c }} />)}
                      </div>
                      <p className="font-mono font-medium" style={{ color: "#C8B89A", fontSize: "0.75rem" }}>
                        @{acc.handle}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Lighting line */}
                <p className="mt-4 pt-3 leading-relaxed" style={{ borderTop: "1px solid rgba(200,184,154,0.08)", color: "#A09890", fontSize: "0.875rem" }}>
                  <span className="font-mono not-italic text-xs mr-2" style={{ color: "#C8B89A" }}>Lighting:</span>
                  {catAccounts.map((a) => a.lighting).join(" · ")}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}