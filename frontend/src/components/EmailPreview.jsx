import React, { useState } from "react";
import toast from "react-hot-toast";

export default function EmailPreview({ email }) {
  const [copied, setCopied] = useState(false);

  if (!email) return (
    <div className="empty-state" style={{ minHeight: 380 }}>
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
        <rect x="6" y="12" width="40" height="28" rx="4" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M6 18l20 13 20-13" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
      <p>Your generated email will appear here</p>
      <span>Fill in the form and click Generate Email</span>
    </div>
  );

  const copyAll = async () => {
    await navigator.clipboard.writeText(`Subject: ${email.subject}\n\n${email.body}`);
    setCopied(true); toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ animation: "fadeUp 0.4s ease both" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <span className="badge badge-green">
            <svg width="7" height="7" viewBox="0 0 7 7"><circle cx="3.5" cy="3.5" r="3.5" fill="currentColor"/></svg>
            Generated
          </span>
          {email.wordCount && <span className="badge badge-muted">{email.wordCount} words</span>}
        </div>
        <button className="btn btn-primary" onClick={copyAll} style={{ padding: "8px 16px", fontSize: 13 }}>
          {copied ? "✓ Copied!" : "Copy All"}
        </button>
      </div>

      <div style={{
        background: "var(--bg-input)", border: "1px solid var(--border)",
        borderRadius: "var(--radius-sm)", padding: "16px", marginBottom: 12,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: "var(--purple)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 7 }}>Subject Line</p>
            <p style={{ fontSize: 15, fontWeight: 500, color: "var(--text-primary)", lineHeight: 1.4 }}>{email.subject}</p>
          </div>
          <button className="btn btn-ghost" onClick={() => { navigator.clipboard.writeText(email.subject); toast.success("Subject copied!"); }}
            style={{ padding: "6px 12px", fontSize: 12, flexShrink: 0 }}>Copy</button>
        </div>
      </div>

      <div style={{ background: "var(--bg-input)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <p style={{ fontSize: 11, fontWeight: 600, color: "var(--purple)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Email Body</p>
          <button className="btn btn-ghost" onClick={() => { navigator.clipboard.writeText(email.body); toast.success("Body copied!"); }}
            style={{ padding: "6px 12px", fontSize: 12 }}>Copy</button>
        </div>
        <div style={{ fontSize: 14, lineHeight: 1.85, color: "var(--text-primary)", whiteSpace: "pre-wrap" }}>{email.body}</div>
      </div>

      {email.createdAt && (
        <p style={{ fontSize: 11, color: "var(--text-faint)", marginTop: 10, textAlign: "right" }}>
          Generated at {new Date(email.createdAt).toLocaleTimeString()}
        </p>
      )}
    </div>
  );
}
