"use client";
import { accounts, categoryColors } from "./data";
import { Users, Instagram, Youtube, ExternalLink } from "lucide-react";

export default function AccountRoster() {
  return (
    <section id="roster" className="py-12 px-4 sm:px-6" style={{ background: "#0F0F0D" }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="font-mono text-xs tracking-[0.25em] uppercase mb-3" style={{ color: "#C8B89A" }}>
            § 01 — The Subjects
          </p>
          <h2 className="font-serif leading-tight" style={{ fontSize: "clamp(1.8rem,5vw,3rem)", color: "#EDE8DF" }}>
            The Accounts <em style={{ color: "#C8B89A" }}>Under the Lens</em>
          </h2>
          <p className="mt-3 max-w-lg font-light leading-relaxed" style={{ color: "#8A8478", fontSize: "clamp(0.9rem,2vw,1rem)" }}>
            Ten creators analyzed across color palette, lighting style, and recurring visual objects.
          </p>
        </div>

        {/* 9 cards in 3-col grid, 10th centered */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {accounts.slice(0, 9).map((account, i) => (
            <AccountCard key={account.handle} account={account} index={i} />
          ))}
        </div>
        {/* 10th card centered */}
        {accounts[9] && (
          <div className="flex justify-center mt-5">
            <div className="w-full sm:w-1/2 lg:w-1/3">
              <AccountCard account={accounts[9]} index={9} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function AccountCard({ account, index }: { account: (typeof accounts)[0]; index: number }) {
  const catColor = categoryColors[account.category];
  const initials = account.handle.slice(0, 2).toUpperCase();
  const profileUrl = account.platform === "instagram"
    ? `https://instagram.com/${account.handle}`
    : `https://youtube.com/@${account.handle}`;

  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1"
      style={{
        background: "#1A1A17",
        border: "1px solid rgba(200,184,154,0.14)",
        animationDelay: `${index * 60}ms`,
      }}
    >
      {/* Avatar + handle row */}
      <div className="flex flex-col items-center text-center gap-3">
        {/* Clickable avatar */}
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative"
          aria-label={`Visit ${account.handle} on ${account.platform}`}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center font-mono text-xl font-medium transition-transform duration-200 group-hover:scale-105"
            style={{
              background: catColor + "22",
              color: catColor,
              border: `2px solid ${catColor}55`,
            }}
          >
            {initials}
          </div>
          {/* hover overlay */}
          <div className="absolute inset-0 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background: "rgba(0,0,0,0.45)" }}>
            <ExternalLink className="w-5 h-5" style={{ color: "#EDE8DF" }} />
          </div>
        </a>

        {/* Handle + platform */}
        <div>
          <a href={profileUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 group">
            <span className="font-serif text-lg" style={{ color: "#EDE8DF" }}>
              @{account.handle}
            </span>
            <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-60 transition-opacity" style={{ color: "#C8B89A" }} />
          </a>
          <div className="flex items-center justify-center gap-1.5 mt-1">
            {account.platform === "instagram"
              ? <Instagram className="w-3.5 h-3.5" style={{ color: "#8A8478" }} />
              : <Youtube className="w-3.5 h-3.5" style={{ color: "#8A8478" }} />}
            <span className="font-mono text-xs" style={{ color: "#8A8478" }}>{account.platform}</span>
          </div>
        </div>

        {/* Category pill */}
        <span className="text-[10px] font-mono tracking-[0.15em] uppercase px-3 py-1 rounded-full"
          style={{ background: catColor + "18", color: catColor, border: `1px solid ${catColor}35` }}>
          {account.categoryLabel}
        </span>
      </div>

      {/* Palette swatches */}
      <div className="flex gap-2 h-6">
        {account.palette.map((color, j) => (
          <div key={j} className="flex-1 rounded-full" style={{ background: color }} title={color} />
        ))}
      </div>

      {/* Lighting */}
      <p className="font-light italic text-center leading-snug" style={{ color: "#B0A898", fontSize: "0.9rem" }}>
        {account.lighting}
      </p>

      {/* Hero objects */}
      <div className="flex flex-wrap justify-center gap-1.5">
        {account.heroObjects.slice(0, 5).map((obj) => (
          <span key={obj} className="font-mono text-xs px-2.5 py-1 rounded"
            style={{ background: "rgba(200,184,154,0.09)", color: "#9A9088" }}>
            {obj}
          </span>
        ))}
        {account.heroObjects.length > 5 && (
          <span className="font-mono text-xs px-2 py-1 rounded" style={{ color: "#5A5450" }}>
            +{account.heroObjects.length - 5}
          </span>
        )}
      </div>

      {/* Followers */}
      <div className="flex items-center justify-center gap-2 pt-3"
        style={{ borderTop: "1px solid rgba(200,184,154,0.1)" }}>
        <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "rgba(200,184,154,0.15)" }}>
          <Users className="w-3.5 h-3.5" style={{ color: "#C8B89A" }} />
        </div>
        <span className="font-mono text-sm font-medium" style={{ color: "#C8B89A" }}>{account.followers}</span>
        <span className="font-mono text-xs uppercase tracking-wider" style={{ color: "#4A4540" }}>followers</span>
      </div>
    </div>
  );
}