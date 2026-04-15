export default function Footer() {
  return (
    <footer className="py-10 px-6" style={{ borderTop: "1px solid rgba(200,184,154,0.1)", background: "#0F0F0D" }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-serif text-lg italic" style={{ color: "#EDE8DF" }}>Curating Calm</p>
          <p className="font-mono text-[10px] tracking-widest mt-1" style={{ color: "#3A3530" }}>
            DIGITAL HUMANITIES · VISUAL ANALYSIS PROJECT
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-xs" style={{ color: "#3A3530" }}>10 accounts · 5 categories</p>
          <p className="font-mono text-xs mt-0.5" style={{ color: "#2A2520" }}>Instagram & YouTube · 2024–25</p>
        </div>
      </div>
    </footer>
  );
}