import React from "react";

const TONES = [
  { value: "professional", label: "Professional", icon: "💼", desc: "Formal & polished" },
  { value: "friendly",     label: "Friendly",     icon: "👋", desc: "Warm & approachable" },
  { value: "bold",         label: "Bold",         icon: "⚡", desc: "Direct & punchy" },
  { value: "casual",       label: "Casual",       icon: "😎", desc: "Relaxed & natural" },
  { value: "persuasive",   label: "Persuasive",   icon: "🎯", desc: "Compelling CTA" },
];

export default function ToneSelector({ value, onChange }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div className="section-label">Tone</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8 }}>
        {TONES.map((tone) => {
          const active = value === tone.value;
          return (
            <button key={tone.value} type="button" onClick={() => onChange(tone.value)} style={{
              display: "flex", flexDirection: "column", alignItems: "center",
              gap: 4, padding: "12px 6px",
              background: active ? "rgba(124,58,237,0.15)" : "var(--bg-input)",
              border: `1px solid ${active ? "var(--purple)" : "var(--border)"}`,
              borderRadius: "var(--radius-sm)", cursor: "pointer", transition: "all 0.2s",
              boxShadow: active ? "0 0 12px rgba(124,58,237,0.2)" : "none",
            }}>
              <span style={{ fontSize: 18 }}>{tone.icon}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: active ? "var(--purple-light)" : "var(--text-primary)", fontFamily: "var(--sans)" }}>
                {tone.label}
              </span>
              <span style={{ fontSize: 10, color: "var(--text-faint)", textAlign: "center", lineHeight: 1.3 }}>{tone.desc}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
