import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();
  return (
    <nav style={{
      borderBottom: "1px solid rgba(167,139,250,0.12)",
      background: "rgba(10,10,20,0.9)",
      backdropFilter: "blur(16px)",
      position: "sticky", top: 0, zIndex: 100,
    }}>
      <div style={{
        maxWidth: 1160, margin: "0 auto", padding: "0 24px",
        height: 62, display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 9,
            background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 2px 14px rgba(124,58,237,0.4)",
          }}>
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
              <path d="M2 4.5h13M2 8.5h9M2 12.5h11" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </div>
          <span style={{ fontFamily: "var(--serif)", fontSize: 21, color: "var(--text-primary)", letterSpacing: "-0.01em" }}>
            Cold<span style={{ color: "var(--purple)" }}>Craft</span>
          </span>
        </Link>
        <div style={{ display: "flex", gap: 4 }}>
          {[{ path: "/", label: "Generate" }, { path: "/history", label: "History" }].map(({ path, label }) => (
            <Link key={path} to={path} style={{
              padding: "7px 16px", borderRadius: "var(--radius-sm)",
              fontSize: 13, fontWeight: 500, textDecoration: "none", transition: "all 0.2s",
              background: pathname === path ? "var(--purple-dim)" : "transparent",
              color: pathname === path ? "var(--purple)" : "var(--text-muted)",
              border: `1px solid ${pathname === path ? "var(--border-hover)" : "transparent"}`,
            }}>{label}</Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
