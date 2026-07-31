"use client";

import { useEffect, useState, useRef } from "react";

const ROTATING_WORDS = [
  "un plombier",
  "une styliste",
  "un mécanicien",
  "une femme de ménage",
  "un électricien",
  "un déménageur",
];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const dotRef = useRef<SVGCircleElement>(null);

  // Rotating word animation
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex((i) => (i + 1) % ROTATING_WORDS.length);
        setVisible(true);
      }, 400);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  // Traveling dot along SVG path
  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;
    const path = document.getElementById("connect-path") as SVGPathElement | null;
    if (!path) return;

    let progress = 0;
    let animId: number;

    const animate = () => {
      progress = (progress + 0.003) % 1;
      const len = path.getTotalLength();
      const pt = path.getPointAtLength(progress * len);
      dot.setAttribute("cx", String(pt.x));
      dot.setAttribute("cy", String(pt.y));
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20 "
      style={{ background: "var(--bg-deep)" }}
    >
      {/* Background ambient blobs */}
      <div className="absolute inset-0 pointer-events-none select-none ">
        <div
          className="absolute rounded-full blur-3xl"
          style={{
            width: "600px",
            height: "600px",
            background: "radial-gradient(circle, rgba(255,107,74,0.12) 0%, transparent 70%)",
            top: "-150px",
            right: "-100px",
          }}
        />
        <div
          className="absolute rounded-full blur-3xl"
          style={{
            width: "500px",
            height: "500px",
            background: "radial-gradient(circle, rgba(43,217,192,0.10) 0%, transparent 70%)",
            bottom: "-100px",
            left: "-150px",
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text Content */}
          <div className="flex flex-col gap-8">
            {/* Eyebrow */}
            <div className="flex items-center gap-2">
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "rgba(43,217,192,0.10)",
                  border: "1px solid rgba(43,217,192,0.25)",
                  borderRadius: "99px",
                  padding: "6px 16px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "var(--teal)",
                  letterSpacing: "0.5px",
                  textTransform: "uppercase",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse inline-block" style={{ background: "var(--teal)" }} />
                La mise en relation de confiance
              </span>
            </div>

            {/* Main Headline */}
            <div>
              <h1
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "clamp(40px, 6vw, 72px)",
                  lineHeight: 1.08,
                  letterSpacing: "-2px",
                  color: "var(--text-primary)",
                }}
              >
                Trouvez{" "}
                <span
                  style={{
                    display: "inline-block",
                    transition: "opacity 0.35s ease, transform 0.35s ease",
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0)" : "translateY(-12px)",
                    background: "linear-gradient(135deg, var(--coral), var(--gold))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {ROTATING_WORDS[wordIndex]}
                </span>
                <br />
                près de chez vous.
              </h1>
            </div>

            {/* Subtitle */}
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "17px",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                maxWidth: "480px",
              }}
            >
              Linka est la première plateforme africaine qui connecte vos besoins
              quotidiens à des prestataires locaux vérifiés. Rapide, sécurisé,
              et suivi en temps réel via WhatsApp.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#waitlist"
                id="hero-cta-client"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "15px",
                  color: "#0F0E17",
                  background: "var(--coral)",
                  borderRadius: "14px",
                  padding: "14px 28px",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.2s",
                  boxShadow: "0 8px 32px rgba(255,107,74,0.35)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 48px rgba(255,107,74,0.5)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(255,107,74,0.35)";
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                Je cherche un service
              </a>
              <a
                href="#waitlist"
                id="hero-cta-provider"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "15px",
                  color: "var(--teal)",
                  background: "rgba(43,217,192,0.1)",
                  border: "1.5px solid rgba(43,217,192,0.35)",
                  borderRadius: "14px",
                  padding: "14px 28px",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(43,217,192,0.18)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(43,217,192,0.1)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2Z" /><path d="M9 12h6" /><path d="M12 9v6" />
                </svg>
                Je propose mes services
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["#FF6B4A", "#2BD9C0", "#FFC857", "#A78BFA", "#34D399"].map((color, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 flex items-center justify-center text-xs font-bold"
                    style={{
                      background: color,
                      borderColor: "var(--bg-deep)",
                      color: "#0F0E17",
                    }}
                  >
                    {["A", "K", "M", "F", "D"][i]}
                  </div>
                ))}
              </div>
              <div>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--text-secondary)" }}>
                  <strong style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)", fontWeight: 700 }}>3 000+</strong>{" "}
                  prestataires vérifiés nous rejoignent
                </p>
                <div className="flex gap-0.5 mt-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} width="12" height="12" viewBox="0 0 24 24" fill="var(--gold)">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--gold)", marginLeft: "4px" }}>4.9</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Floating Cards + Animated Connection */}
          <div className="relative flex items-center justify-center min-h-96 lg:min-h-auto">
            <div className="relative w-full max-w-sm mx-auto" style={{ height: "420px" }}>

              {/* Client Card */}
              <div
                className="float-card-1 glow-coral absolute"
                style={{
                  top: "20px",
                  right: "0",
                  width: "220px",
                  background: "var(--bg-panel)",
                  borderRadius: "20px",
                  border: "1px solid rgba(255,107,74,0.25)",
                  padding: "20px",
                  zIndex: 2,
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: "var(--coral)", color: "#0F0E17" }}
                  >
                    K
                  </div>
                  <div>
                    <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "14px", color: "var(--text-primary)" }}>Kofi A.</p>
                    <p style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--coral)", textTransform: "uppercase" }}>Client</p>
                  </div>
                </div>
                <div
                  className="rounded-xl p-3"
                  style={{ background: "rgba(255,107,74,0.08)", border: "1px solid rgba(255,107,74,0.15)" }}
                >
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                    🔍 Besoin d&apos;un plombier
                    <br />
                    <span style={{ color: "var(--text-muted)" }}>Abidjan, Cocody · Maintenant</span>
                  </p>
                </div>
                <div className="flex items-center gap-1.5 mt-3">
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--coral)" }} />
                  <p style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-muted)" }}>En recherche...</p>
                </div>
              </div>

              {/* SVG Connection Line */}
              <svg
                viewBox="0 0 360 420"
                className="absolute inset-0 w-full h-full"
                style={{ zIndex: 1, pointerEvents: "none" }}
              >
                <defs>
                  <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--coral)" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="var(--teal)" stopOpacity="0.6" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <path
                  id="connect-path"
                  d="M280 80 C230 150, 130 270, 80 340"
                  stroke="url(#lineGrad)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="6 4"
                  opacity="0.5"
                />
                <circle
                  ref={dotRef}
                  r="5"
                  fill="white"
                  filter="url(#glow)"
                  style={{ opacity: 0.9 }}
                />
              </svg>

              {/* Provider Card */}
              <div
                className="float-card-2 glow-teal absolute"
                style={{
                  bottom: "40px",
                  left: "0",
                  width: "220px",
                  background: "var(--bg-panel)",
                  borderRadius: "20px",
                  border: "1px solid rgba(43,217,192,0.25)",
                  padding: "20px",
                  zIndex: 2,
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: "var(--teal)", color: "#0F0E17" }}
                  >
                    M
                  </div>
                  <div>
                    <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "14px", color: "var(--text-primary)" }}>Moussa D.</p>
                    <p style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--teal)", textTransform: "uppercase" }}>Prestataire · Plombier</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} width="11" height="11" viewBox="0 0 24 24" fill="var(--gold)">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--gold)", marginLeft: "4px" }}>4.8 · 127 avis</span>
                </div>
                <div
                  className="rounded-xl p-3"
                  style={{ background: "rgba(43,217,192,0.08)", border: "1px solid rgba(43,217,192,0.15)" }}
                >
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                    ✅ Disponible maintenant
                    <br />
                    <span style={{ color: "var(--text-muted)" }}>~15 min · Cocody, Abidjan</span>
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-secondary)", letterSpacing: "1px", textTransform: "uppercase" }}>
          Découvrir
        </p>
        <div
          className="w-px h-10 animate-pulse"
          style={{ background: "linear-gradient(to bottom, var(--teal), transparent)" }}
        />
      </div>
    </section>
  );
}
