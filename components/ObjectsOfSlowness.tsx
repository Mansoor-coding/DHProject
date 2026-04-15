"use client";
import { accounts } from "./data";

function getObjectFrequency() {
  const freq: Record<string, number> = {};
  accounts.forEach((acc) => {
    acc.heroObjects.forEach((obj) => {
      const key = obj.toLowerCase().trim();
      freq[key] = (freq[key] || 0) + 1;
    });
  });
  return Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 18);
}

const objectCategories = [
  {
    label: "The Natural World",
    objects: ["mountains", "rivers", "fields", "hills", "forests", "lakes", "flowers", "trees", "wheat"],
    interpretation:
      "Nature is the protagonist, not the backdrop. Rivers and hills signal a pace that capitalism cannot quantify — they appear as proof that a slower world existed and still does.",
  },
  {
    label: "Domestic Ritual",
    objects: ["garden", "backyard", "wooden home interiors", "dining tables", "food spreads"],
    interpretation:
      "The home becomes a site of mindful production. Food spreads are photographed not as meals but as rituals — the act of making is the point, not the product.",
  },
  {
    label: "The Body & Labour",
    objects: ["female figure", "educator figure", "care symbols", "workshops"],
    interpretation:
      "Bodies appear as practicing subjects — tending, teaching, nurturing. Care-work is framed as aesthetic pleasure rather than invisible labor.",
  },
  {
    label: "Ancestral Objects",
    objects: ["jain cooking pots", "fire or cooking flames", "kulluvi dress", "pahadi dress"],
    interpretation:
      "Traditional material culture — regional garments, clay pots, open fire — function as signs of authenticity, anchoring the aesthetic in pre-industrial time.",
  },
];

export default function ObjectsOfSlowness() {
  const frequencies = getObjectFrequency();
  const max = frequencies[0]?.[1] ?? 1;

  return (
    <section className="py-12 px-4 sm:px-6" style={{ background: "#0F0F0D" }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="font-mono text-xs tracking-[0.25em] uppercase mb-3" style={{ color: "#C8B89A" }}>
            § 03 — The Analysis
          </p>
          <h2 className="font-serif leading-tight" style={{ fontSize: "clamp(1.8rem,5vw,3rem)", color: "#EDE8DF" }}>
            The Objects <em style={{ color: "#C8B89A" }}>of Slowness</em>
          </h2>
          <p className="mt-3 max-w-lg font-light leading-relaxed" style={{ color: "#A09890", fontSize: "clamp(0.9rem,2vw,1rem)" }}>
            Certain objects appear again and again — not randomly, but as a shared grammar. These are the visual shorthand for a slower world.
          </p>
        </div>

        {/* Frequency chart */}
        <div className="rounded-2xl p-5 sm:p-6 mb-6"
          style={{ background: "#1A1A17", border: "1px solid rgba(200,184,154,0.12)" }}>
          <h3 className="font-serif text-xl mb-6" style={{ color: "#EDE8DF" }}>Recurring Objects Across All Accounts</h3>
          <div className="space-y-3">
            {frequencies.map(([obj, count]) => (
              <div key={obj} className="flex items-center gap-3">
                <span className="font-mono text-xs w-28 sm:w-36 text-right capitalize flex-shrink-0"
                  style={{ color: "#C8B89A" }}>
                  {obj}
                </span>
                <div className="flex-1 h-5 rounded-full overflow-hidden" style={{ background: "rgba(200,184,154,0.07)" }}>
                  <div className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${(count / max) * 100}%`,
                      background: count >= 3 ? "#8FAF8C" : count === 2 ? "#C8B89A" : "rgba(200,184,154,0.3)",
                    }}
                  />
                </div>
                <span className="font-mono text-xs w-6 flex-shrink-0" style={{ color: "#C8B89A" }}>{count}×</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 mt-6 pt-5" style={{ borderTop: "1px solid rgba(200,184,154,0.08)" }}>
            {[
              { c: "#8FAF8C", l: "3+ accounts" },
              { c: "#C8B89A", l: "2 accounts" },
              { c: "rgba(200,184,154,0.3)", l: "1 account" },
            ].map((l) => (
              <div key={l.l} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ background: l.c }} />
                <span className="font-mono text-xs" style={{ color: "#A09890" }}>{l.l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Thematic cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {objectCategories.map((cat) => (
            <div key={cat.label} className="rounded-2xl p-5 sm:p-6"
              style={{ background: "#1A1A17", border: "1px solid rgba(200,184,154,0.12)" }}>
              <h4 className="font-serif text-xl mb-3" style={{ color: "#EDE8DF" }}>{cat.label}</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {cat.objects.map((o) => (
                  <span key={o} className="font-mono text-xs px-2.5 py-1 rounded"
                    style={{ background: "rgba(200,184,154,0.1)", color: "#C8B89A" }}>
                    {o}
                  </span>
                ))}
              </div>
              <p className="leading-relaxed" style={{ color: "#B0A898", fontSize: "0.9rem" }}>
                {cat.interpretation}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}