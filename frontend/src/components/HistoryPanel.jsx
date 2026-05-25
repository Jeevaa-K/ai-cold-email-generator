import React from "react";
import toast from "react-hot-toast";
import { deleteEmail } from "../services/api";

export default function HistoryPanel({ emails, onDelete, onSelect, selectedId }) {
  const handleDelete = async (e, id) => {
    e.stopPropagation();
    try {
      await deleteEmail(id);
      toast.success("Deleted");
      onDelete(id);
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (!emails.length) {
    return (
      <div className="empty-state">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <rect x="6" y="8" width="28" height="24" rx="3" stroke="currentColor" strokeWidth="1.4"/>
          <path d="M6 14l14 9 14-9" stroke="currentColor" strokeWidth="1.4"/>
        </svg>
        <p>No emails generated yet</p>
        <span>Your history will appear here</span>
      </div>
    );
  }

  const TONE_COLORS = {
    professional: "#7090e8",
    friendly: "#70c98e",
    bold: "#e87070",
    casual: "#e8c670",
    persuasive: "#c870e8",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {emails.map((email, i) => {
        const active = selectedId === email._id;
        return (
          <div
            key={email._id}
            onClick={() => onSelect(email)}
            style={{
              background: active ? "var(--gold-dim)" : "var(--bg-input)",
              border: `1px solid ${active ? "var(--gold)" : "var(--border)"}`,
              borderRadius: "var(--radius-sm)",
              padding: "14px 16px",
              cursor: "pointer",
              transition: "all 0.2s",
              animation: `fadeUp 0.3s ${i * 0.04}s ease both`,
            }}
            onMouseEnter={(e) => { if (!active) e.currentTarget.style.borderColor = "var(--border-hover)"; }}
            onMouseLeave={(e) => { if (!active) e.currentTarget.style.borderColor = "var(--border)"; }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  fontSize: 13, fontWeight: 500, color: "var(--text-primary)",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                  marginBottom: 4,
                }}>
                  {email.generatedEmail?.subject || "Untitled"}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
                    → {email.prospectName} @ {email.prospectCompany}
                  </span>
                  <span style={{
                    fontSize: 10, padding: "1px 7px", borderRadius: 10, fontWeight: 500,
                    background: `${TONE_COLORS[email.tone]}18`,
                    color: TONE_COLORS[email.tone] || "var(--text-muted)",
                    border: `1px solid ${TONE_COLORS[email.tone]}30`,
                    textTransform: "capitalize",
                  }}>
                    {email.tone}
                  </span>
                </div>
                <p style={{ fontSize: 11, color: "var(--text-faint)", marginTop: 4 }}>
                  {new Date(email.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
              <button
                onClick={(e) => handleDelete(e, email._id)}
                className="btn btn-danger"
                style={{ padding: "5px 8px", fontSize: 11, flexShrink: 0 }}
                title="Delete"
              >
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M2 3.5h9M5 3.5V2.5h3v1M4 3.5l.5 7h4l.5-7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
