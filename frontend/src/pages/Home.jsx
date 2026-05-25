import React, { useState } from "react";
import toast from "react-hot-toast";
import EmailForm from "../components/EmailForm";
import EmailPreview from "../components/EmailPreview";
import { generateEmail } from "../services/api";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState(null);

  const handleGenerate = async (formData) => {
    setLoading(true);
    setEmail(null);
    try {
      const result = await generateEmail(formData);
      setEmail(result);
      toast.success("Email generated!");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page">
      <div className="animate-fade-up" style={{ textAlign: "center", marginBottom: 52, paddingTop: 12 }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}>
          <span className="badge badge-gold">✦ Powered by Groq AI</span>
        </div>
        <h1 style={{
          fontFamily: "var(--serif)", fontSize: "clamp(38px, 6vw, 60px)",
          fontWeight: 400, lineHeight: 1.1, letterSpacing: "-0.02em",
          color: "var(--text-primary)", marginBottom: 16,
        }}>
          Cold emails that<br />
          <em style={{
            color: "transparent",
            backgroundImage: "linear-gradient(135deg, var(--purple-deep), var(--purple-light))",
            WebkitBackgroundClip: "text", backgroundClip: "text",
          }}>actually get replies</em>
        </h1>
        <p style={{ fontSize: 16, color: "var(--text-muted)", maxWidth: 460, margin: "0 auto", lineHeight: 1.7 }}>
          Fill in your prospect details and let AI write a personalized, conversion-focused cold email in seconds.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "start" }} className="home-grid">
        <div className="card animate-fade-up-1">
          <h2 style={{ fontFamily: "var(--serif)", fontSize: 23, fontWeight: 400, marginBottom: 28, color: "var(--text-primary)" }}>
            Email Details
          </h2>
          <EmailForm onGenerate={handleGenerate} loading={loading} />
        </div>

        <div className="card animate-fade-up-2" style={{ position: "sticky", top: 82 }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: 23, fontWeight: 400, marginBottom: 28, color: "var(--text-primary)" }}>
            Generated Email
          </h2>
          {loading ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18, padding: "80px 0" }}>
              <div style={{
                width: 44, height: 44, borderRadius: "50%",
                border: "3px solid var(--border)", borderTopColor: "var(--purple)",
                animation: "spin 0.8s linear infinite",
                boxShadow: "0 0 20px rgba(124,58,237,0.3)",
              }} />
              <p style={{ color: "var(--text-muted)", fontSize: 14 }}>AI is crafting your email...</p>
            </div>
          ) : <EmailPreview email={email} />}
        </div>
      </div>

      <style>{`@media(max-width:768px){ .home-grid{ grid-template-columns:1fr !important; } }`}</style>
    </main>
  );
}
