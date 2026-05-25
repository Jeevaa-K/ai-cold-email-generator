import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import HistoryPanel from "../components/HistoryPanel";
import EmailPreview from "../components/EmailPreview";
import { getHistory, clearHistory } from "../services/api";

export default function History() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [pagination, setPagination] = useState({});
  const [page, setPage] = useState(1);

  const fetchHistory = async (p = 1) => {
    setLoading(true);
    try {
      const res = await getHistory(p, 20);
      setEmails(res.data);
      setPagination(res.pagination);
      if (res.data.length > 0 && !selected) {
        setSelected(res.data[0]);
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchHistory(page); }, [page]);

  const handleDelete = (id) => {
    setEmails((prev) => prev.filter((e) => e._id !== id));
    if (selected?._id === id) setSelected(null);
  };

  const handleClear = async () => {
    if (!window.confirm("Clear all email history? This cannot be undone.")) return;
    try {
      await clearHistory();
      setEmails([]);
      setSelected(null);
      toast.success("History cleared");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const selectedPreview = selected
    ? { subject: selected.generatedEmail?.subject, body: selected.generatedEmail?.body,
        wordCount: selected.wordCount, createdAt: selected.createdAt }
    : null;

  return (
    <main className="page">
      {/* Header */}
      <div className="animate-fade-up" style={{ display: "flex", alignItems: "flex-end",
        justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(28px, 5vw, 42px)",
            fontWeight: 400, color: "var(--text-primary)", lineHeight: 1.2, marginBottom: 6 }}>
            Email History
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
            {pagination.total
              ? `${pagination.total} email${pagination.total !== 1 ? "s" : ""} generated`
              : "All your generated emails"}
          </p>
        </div>
        {emails.length > 0 && (
          <button className="btn btn-danger" onClick={handleClear} style={{ fontSize: 13 }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 4h10M5 4V2.5h4V4M3.5 4l.5 8h6l.5-8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Clear All
          </button>
        )}
      </div>

      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: "80px 0" }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%",
            border: "3px solid var(--border)", borderTopColor: "var(--gold)",
            animation: "spin 0.8s linear infinite" }} />
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "340px 1fr",
          gap: 24, alignItems: "start" }} className="history-grid">

          {/* Left: list */}
          <div className="animate-fade-up-delay-1">
            <HistoryPanel
              emails={emails}
              onDelete={handleDelete}
              onSelect={setSelected}
              selectedId={selected?._id}
            />

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div style={{ display: "flex", gap: 8, marginTop: 16, justifyContent: "center" }}>
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    className={p === page ? "btn btn-primary" : "btn btn-ghost"}
                    onClick={() => setPage(p)}
                    style={{ padding: "6px 12px", fontSize: 13 }}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: preview */}
          <div className="card animate-fade-up-delay-2" style={{ position: "sticky", top: 80 }}>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 20, fontWeight: 400,
              marginBottom: 20, color: "var(--text-primary)" }}>
              {selected ? `Email to ${selected.prospectName}` : "Select an email"}
            </h2>
            <EmailPreview email={selectedPreview} />
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .history-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
