import React, { useState } from "react";
import ToneSelector from "./ToneSelector";

const INITIAL = {
  senderName: "", senderRole: "", senderCompany: "",
  recipientName: "", recipientRole: "", recipientCompany: "",
  goal: "", tone: "professional", additionalContext: "",
};

export default function EmailForm({ onGenerate, loading }) {
  const [form, setForm] = useState(INITIAL);
  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));
  const isValid = form.senderName && form.recipientName && form.recipientCompany && form.goal;

  return (
    <form onSubmit={(e) => { e.preventDefault(); onGenerate(form); }}
      style={{ display: "flex", flexDirection: "column", gap: 22 }}>

      <div>
        <div className="section-label">① Prospect Details</div>
        <div className="grid-2">
          <div className="input-group">
            <label>First Name *</label>
            <input placeholder="e.g. Sarah" value={form.recipientName} onChange={set("recipientName")} />
          </div>
          <div className="input-group">
            <label>Company *</label>
            <input placeholder="e.g. Acme Corp" value={form.recipientCompany} onChange={set("recipientCompany")} />
          </div>
        </div>
        <div className="input-group" style={{ marginTop: 14 }}>
          <label>Role / Title</label>
          <input placeholder="e.g. Head of Marketing" value={form.recipientRole} onChange={set("recipientRole")} />
        </div>
      </div>

      <div className="divider" />

      <div>
        <div className="section-label">② Your Details</div>
        <div className="grid-2">
          <div className="input-group">
            <label>Your Name *</label>
            <input placeholder="e.g. Alex" value={form.senderName} onChange={set("senderName")} />
          </div>
          <div className="input-group">
            <label>Your Company</label>
            <input placeholder="e.g. TechCo" value={form.senderCompany} onChange={set("senderCompany")} />
          </div>
        </div>
        <div className="input-group" style={{ marginTop: 14 }}>
          <label>Your Role</label>
          <input placeholder="e.g. Sales Manager" value={form.senderRole} onChange={set("senderRole")} />
        </div>
      </div>

      <div className="divider" />

      <div className="input-group">
        <label>Goal / Value Proposition *</label>
        <input
          placeholder="e.g. AI analytics platform that reduces reporting time by 80%"
          value={form.goal} onChange={set("goal")}
        />
      </div>

      <div className="divider" />

      <ToneSelector value={form.tone} onChange={(t) => setForm((p) => ({ ...p, tone: t }))} />

      <div className="divider" />

      <div className="input-group">
        <label>Additional Context <span style={{ color: "var(--text-faint)", fontSize: 11, textTransform: "none", fontWeight: 400 }}>(optional)</span></label>
        <textarea placeholder="e.g. They recently raised a Series B, or their Q3 report mentioned scaling issues..." value={form.additionalContext} onChange={set("additionalContext")} rows={3} />
      </div>

      <button type="submit" disabled={!isValid || loading} className="btn btn-primary"
        style={{ width: "100%", padding: "14px", fontSize: 15 }}>
        {loading ? (<><span className="spinner" />Crafting your email...</>) : (
          <><svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>Generate Email</>
        )}
      </button>
    </form>
  );
}
