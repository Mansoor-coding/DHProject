"use client";

const lightingAnalysis = [
  {
    type: "Golden Hour / Sunkissed",
    accounts: ["pooja_vegesna", "havwild"],
    description: "The warm orange-gold of magic hour flatters skin, softens textures, and carries a temporal message: this moment will pass. The ephemerality is the point.",
    bar: "linear-gradient(90deg,#F57F17,#FFA726)",
  },
  {
    type: "Soft Diffused / Overcast",
    accounts: ["itsrachelhannah", "xwahang"],
    description: "Grey-sky light eliminates shadows entirely, producing a melancholic, contemplative atmosphere. Objects become equal — a visual democracy that mirrors slow living's ethos.",
    bar: "linear-gradient(90deg,#546E7A,#90A4AE)",
  },
  {
    type: "Window Light / Indoor Ambient",
    accounts: ["thuydao_", "vibrantlivingbysridevijasti"],
    description: "Natural window light maintains the 'real home' aesthetic. Harsh artificial lighting signals the commercial; soft indoor light signals the personal, the intimate, the lived-in.",
    bar: "linear-gradient(90deg,#F9A825,#FFF9C4)",
  },
  {
    type: "Harsh Sunlight / Direct",
    accounts: ["villagecookingchannel", "shruthipahari_007"],
    description: "The only accounts using harsh, unfiltered light signal outdoor labor and abundance. Fire-lit cooking and mountain photography embrace contrast as a marker of authenticity over polish.",
    bar: "linear-gradient(90deg,#BF360C,#FF7043)",
  },
];

const colorKeywords = [
  { word: "Sage / Olive", meaning: "Organic restraint, ecological awareness", hex: "#8FAF8C" },
  { word: "Warm Stone / Beige", meaning: "Pre-industrial material memory", hex: "#C8B89A" },
  { word: "Deep Forest Green", meaning: "Rootedness, counter-urban identity", hex: "#2C5F2E" },
  { word: "Golden Yellow", meaning: "Harvest, abundance, seasonal time", hex: "#F9A825" },
  { word: "Mist Grey", meaning: "Contemplation, melancholy, quietude", hex: "#78909C" },
  { word: "Plum / Dusty Purple", meaning: "Spiritual interiority, wellness culture", hex: "#7B3F8C" },
];

export default function ManufacturedMood() {
  return (
    <section className="py-12 px-4 sm:px-6" style={{ background: "#111110" }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="font-mono text-xs tracking-[0.25em] uppercase mb-3" style={{ color: "#C8B89A" }}>
            § 04 — The Mood Machine
          </p>
          <h2 className="font-serif leading-tight" style={{ fontSize: "clamp(1.8rem,5vw,3rem)", color: "#EDE8DF" }}>
            The Manufactured <em style={{ color: "#C8B89A" }}>Mood</em>
          </h2>
          <p className="mt-3 max-w-lg font-light leading-relaxed" style={{ color: "#A09890", fontSize: "clamp(0.9rem,2vw,1rem)" }}>
            Lighting and color grading are not passive choices — they are rhetorical acts. Each style encodes an emotional argument about what it means to live slowly.
          </p>
        </div>

        <h3 className="font-serif text-2xl mb-5" style={{ color: "#EDE8DF" }}>Lighting Typologies</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {lightingAnalysis.map((light) => (
            <div key={light.type} className="rounded-2xl overflow-hidden"
              style={{ background: "#1A1A17", border: "1px solid rgba(200,184,154,0.12)" }}>
              <div className="h-2" style={{ background: light.bar }} />
              <div className="p-5 sm:p-6">
                <h4 className="font-serif text-xl mb-3" style={{ color: "#EDE8DF" }}>{light.type}</h4>
                <div className="flex flex-wrap gap-2 mb-4">
                  {light.accounts.map((a) => (
                    <span key={a} className="font-mono text-xs px-3 py-1 rounded-full"
                      style={{ background: "rgba(200,184,154,0.1)", color: "#C8B89A" }}>
                      @{a}
                    </span>
                  ))}
                </div>
                <p className="leading-relaxed" style={{ color: "#B0A898", fontSize: "0.9rem" }}>
                  {light.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="font-serif text-2xl mb-5" style={{ color: "#EDE8DF" }}>The Semiotics of Color</h3>
        <div className="rounded-2xl p-5 sm:p-6 mb-10"
          style={{ background: "#1A1A17", border: "1px solid rgba(200,184,154,0.12)" }}>
          <p className="leading-relaxed mb-6 max-w-xl" style={{ color: "#A09890", fontSize: "0.9rem" }}>
            Colors in slow living content are argumentative, not decorative. Each palette choice encodes a claim about authenticity, temporality, and relationship to nature.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {colorKeywords.map((ck) => (
              <div key={ck.word} className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl flex-shrink-0" style={{ background: ck.hex }} />
                <div>
                  <p className="font-serif text-base font-medium" style={{ color: "#EDE8DF" }}>{ck.word}</p>
                  <p className="font-mono text-xs mt-0.5" style={{ color: "#A09890" }}>{ck.meaning}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pull quote */}
        <div className="text-center py-10" style={{ borderTop: "1px solid rgba(200,184,154,0.08)" }}>
          <blockquote className="font-serif italic max-w-2xl mx-auto leading-relaxed"
            style={{ fontSize: "clamp(1.2rem,3vw,1.8rem)", color: "rgba(237,232,223,0.65)" }}>
            "Slow living is not the absence of aesthetics — it is aesthetics doing the most work of all."
          </blockquote>
          <cite className="block mt-4 font-mono text-xs tracking-widest not-italic" style={{ color: "#C8B89A" }}>
            — PROJECT OBSERVATION
          </cite>
        </div>
      </div>
    </section>
  );
}