"use client";

import { useState, useRef, useEffect } from "react";

export default function WaitlistCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll(".reveal");
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setError("Veuillez entrer une adresse email valide.");
      return;
    }
    setError("");
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section
      id="waitlist"
      ref={sectionRef}
      className="section-pad relative overflow-hidden"
      style={{ background: "var(--bg-deep)" }}
    >
      {/* Background ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute blur-3xl"
          style={{
            width: "700px",
            height: "400px",
            background: "radial-gradient(ellipse, rgba(43,217,192,0.08) 0%, transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />
        <div
          className="absolute blur-3xl"
          style={{
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, rgba(255,107,74,0.07) 0%, transparent 70%)",
            top: "0",
            right: "10%",
          }}
        />
        {/* Dot grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">

        {/* Tag */}
        <div className="reveal mb-6">
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(255,200,87,0.1)",
              border: "1px solid rgba(255,200,87,0.25)",
              borderRadius: "99px",
              padding: "6px 16px",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              fontWeight: 500,
              color: "var(--gold)",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--gold)" }} />
            Lancement bientôt
          </span>
        </div>

        {/* Title */}
        <h2
          className="reveal"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "clamp(36px, 6vw, 64px)",
            letterSpacing: "-2px",
            color: "var(--text-primary)",
            lineHeight: 1.05,
            marginBottom: "20px",
          }}
        >
          Rejoignez la révolution{" "}
          <span
            style={{
              background: "linear-gradient(135deg, var(--coral), var(--gold), var(--teal))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Linka
          </span>
        </h2>

        <p
          className="reveal"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "17px",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            marginBottom: "40px",
            maxWidth: "520px",
            margin: "0 auto 40px",
          }}
        >
          Soyez parmi les premiers à transformer la façon dont les services locaux fonctionnent
          en Afrique. Inscrivez-vous, nous vous contactons en avant-première.
        </p>

        {!submitted ? (
          <form
            id="waitlist-form"
            onSubmit={handleSubmit}
            className="reveal flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <div className="flex-1 relative">
              <input
                id="waitlist-email"
                type="email"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                required
                style={{
                  width: "100%",
                  background: "var(--bg-panel)",
                  border: error ? "1.5px solid var(--coral)" : "1.5px solid var(--border)",
                  borderRadius: "14px",
                  padding: "14px 18px",
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  color: "var(--text-primary)",
                  outline: "none",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "var(--teal)"; }}
                onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = error ? "var(--coral)" : "var(--border)"; }}
              />
            </div>
            <button
              type="submit"
              id="waitlist-submit"
              disabled={loading}
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "14px",
                color: "#0F0E17",
                background: loading
                  ? "var(--text-muted)"
                  : "linear-gradient(135deg, var(--coral), #FF8C42)",
                borderRadius: "14px",
                padding: "14px 28px",
                border: "none",
                cursor: loading ? "not-allowed" : "pointer",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
                boxShadow: "0 8px 24px rgba(255,107,74,0.35)",
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 32px rgba(255,107,74,0.5)";
                }
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(255,107,74,0.35)";
              }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                  </svg>
                  Envoi...
                </span>
              ) : (
                "M'inscrire →"
              )}
            </button>
          </form>
        ) : (
          <div
            className="reveal flex flex-col items-center gap-3"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(43,217,192,0.15)",
                border: "2px solid var(--teal)",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 12 2 2 4-4" />
                <circle cx="12" cy="12" r="10" />
              </svg>
            </div>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "20px",
                color: "var(--text-primary)",
              }}
            >
              Vous êtes sur la liste ! 🎉
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                color: "var(--text-secondary)",
              }}
            >
              On vous contactera en avant-première au lancement de Linka.
            </p>
          </div>
        )}

        {error && (
          <p
            className="mt-2"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "12px",
              color: "var(--coral)",
            }}
          >
            {error}
          </p>
        )}

        {/* Anti-spam reassurance */}
        {!submitted && (
          <p
            className="reveal mt-4"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "var(--text-muted)",
              letterSpacing: "0.2px",
            }}
          >
            🔒 Pas de spam, jamais. Désabonnez-vous en un clic à tout moment.
          </p>
        )}

        {/* Social proof numbers */}
        <div className="reveal flex flex-wrap justify-center gap-8 mt-16 pt-12"
          style={{ borderTop: "1px solid var(--border)" }}>
          {[
            { num: "3 000+", label: "Prestataires inscrits" },
            { num: "12 pays", label: "Couverture Afrique" },
            { num: "Q4 2025", label: "Lancement prévu" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "28px",
                  letterSpacing: "-1px",
                  background: "linear-gradient(135deg, var(--teal), #7B61FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.num}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "12px",
                  color: "var(--text-muted)",
                  marginTop: "2px",
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
