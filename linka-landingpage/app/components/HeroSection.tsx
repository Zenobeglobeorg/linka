"use client";

import { useEffect, useState, useCallback } from "react";

/* ── Données prestataires ─────────────────────────────────────── */
const SLIDES = [
  { src: "/providers/plumber.png",     label: "Plombier",       meta: "Abidjan · Cocody" },
  { src: "/providers/hairdresser.png", label: "Coiffeuse",      meta: "Abidjan · Plateau" },
  { src: "/providers/mechanic.png",    label: "Mécanicien",     meta: "Abidjan · Yopougon" },
  { src: "/providers/electrician.png", label: "Électricien",    meta: "Abidjan · Marcory" },
  { src: "/providers/cleaner.png",     label: "Aide-ménagère",  meta: "Abidjan · Bingerville" },
  { src: "/providers/delivery.png",    label: "Livreur",        meta: "Abidjan · Abobo" },
];

/* ── Curseur clignotant ───────────────────────────────────────── */
function BlinkingCursor() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setOn((v) => !v), 530);
    return () => clearInterval(t);
  }, []);
  return (
    <span
      aria-hidden
      style={{
        display: "inline-block",
        width: "4px",
        height: "0.82em",
        background: on ? "#0a0a0a" : "transparent",
        borderRadius: "2px",
        marginRight: "8px",
        verticalAlign: "middle",
        flexShrink: 0,
        transition: "background 0.07s",
      }}
    />
  );
}

/* ── Pile d'images ────────────────────────────────────────────── */
function ImageStack({ current }: { current: number }) {
  const n = SLIDES.length;
  const prev = (current - 1 + n) % n;
  const next = (current + 1) % n;

  return (
    <div
      style={{
        position: "relative",
        height: "460px",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* ── Image gauche (floutée) ── */}
      <div
        style={{
          position: "absolute",
          left: "0px",
          top: "40px",
          width: "160px",
          height: "380px",
          borderRadius: "18px",
          overflow: "hidden",
          zIndex: 1,
          transform: "rotate(-4deg) translateX(-20px)",
          opacity: 0.55,
          pointerEvents: "none",
          maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.7) 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.7) 100%)",
          filter: "blur(2px)",
          transition: "all 0.5s ease",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SLIDES[prev].src}
          alt={SLIDES[prev].label}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>

      {/* ── Image centrale principale ── */}
      <div
        style={{
          position: "relative",
          width: "260px",
          height: "420px",
          borderRadius: "22px",
          overflow: "hidden",
          zIndex: 3,
          boxShadow: "0 32px 80px rgba(0,0,0,0.18), 0 8px 24px rgba(0,0,0,0.08)",
          flexShrink: 0,
          transition: "all 0.5s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SLIDES[current].src}
          alt={SLIDES[current].label}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        {/* Overlay gradient bas */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "140px",
            background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 100%)",
          }}
        />
        {/* Badge métier */}
        <div
          style={{
            position: "absolute",
            bottom: "16px",
            left: "14px",
            right: "14px",
            background: "rgba(255,255,255,0.93)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            borderRadius: "14px",
            padding: "11px 14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
          }}
        >
          <div>
            <p style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "#111",
              lineHeight: 1.2,
              fontFamily: "var(--font-display)",
              margin: 0,
            }}>
              {SLIDES[current].label}
            </p>
            <p style={{
              fontSize: "11px",
              color: "#777",
              fontFamily: "var(--font-body)",
              margin: "2px 0 0",
            }}>
              {SLIDES[current].meta}
            </p>
          </div>
          {/* Point "disponible" */}
          <div style={{ display: "flex", alignItems: "center", gap: "5px", flexShrink: 0 }}>
            <div style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#22c55e",
              boxShadow: "0 0 0 3px rgba(34,197,94,0.22)",
            }} />
            <span style={{ fontSize: "10px", color: "#555", fontFamily: "var(--font-body)" }}>
              Dispo
            </span>
          </div>
        </div>
      </div>

      {/* ── Image droite (floutée) ── */}
      <div
        style={{
          position: "absolute",
          right: "0px",
          top: "40px",
          width: "160px",
          height: "380px",
          borderRadius: "18px",
          overflow: "hidden",
          zIndex: 1,
          transform: "rotate(4deg) translateX(20px)",
          opacity: 0.55,
          pointerEvents: "none",
          maskImage: "linear-gradient(to left, transparent 0%, rgba(0,0,0,0.7) 100%)",
          WebkitMaskImage: "linear-gradient(to left, transparent 0%, rgba(0,0,0,0.7) 100%)",
          filter: "blur(2px)",
          transition: "all 0.5s ease",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SLIDES[next].src}
          alt={SLIDES[next].label}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
    </div>
  );
}

/* ── Composant principal ──────────────────────────────────────── */
export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const total = SLIDES.length;

  const goTo = useCallback((i: number) => setCurrent(i), []);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % total);
    }, 3500);
    return () => clearInterval(timer);
  }, [total]);

  return (
    <section
      id="hero"
      style={{
        background: "#ffffff",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        paddingTop: "72px",
      }}
    >
      {/* ── Ligne séparatrice + Bande partenaires ──
      <div
        style={{
          borderTop: "1px solid #ebebeb",
          borderBottom: "1px solid #ebebeb",
          padding: "12px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "48px",
          flexWrap: "wrap",
        }}
      >
        <span style={{
          fontSize: "10px",
          color: "#bbb",
          fontFamily: "var(--font-body)",
          letterSpacing: "1.2px",
          textTransform: "uppercase",
          flexShrink: 0,
        }}>
          Bientôt en partenariat avec
        </span>
        {["Orange CI", "MTN", "Wave", "Jumia"].map((p) => (
          <span
            key={p}
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "12px",
              color: "#c8c8c8",
              letterSpacing: "0.8px",
              textTransform: "uppercase",
              userSelect: "none",
            }}
          >
            {p}
          </span>
        ))}
      </div> */}

      {/* ── Grille principale ── */}
      <div
        className="hero-inner"
        style={{
          flex: 1,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 40px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "60px",
          alignItems: "center",
        }}
      >
        {/* ── Colonne gauche : Texte ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px", padding: "64px 0" }}>

          {/* Badge pill */}
          <div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "#f2f2f2",
                border: "1px solid #e8e8e8",
                borderRadius: "99px",
                padding: "7px 16px 7px 12px",
                fontFamily: "var(--font-body)",
                fontSize: "12px",
                fontWeight: 500,
                color: "#333",
                letterSpacing: "0.1px",
              }}
            >
              <span style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: "#111",
                flexShrink: 0,
              }} />
              Des prestataires vérifiés près de chez vous
            </span>
          </div>

          {/* Titre H1 avec curseur */}
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(44px, 5.2vw, 70px)",
              lineHeight: 1.04,
              letterSpacing: "-3px",
              color: "#0a0a0a",
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "2px",
            }}
          >
            {/* Ligne 1 avec curseur */}
            <span style={{ display: "flex", alignItems: "center" }}>
              <BlinkingCursor />
              Trouvez le bon
            </span>
            <span>prestataire.</span>
            <span>Près de chez vous.</span>
          </h1>

          {/* Paragraphe */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              color: "#777",
              lineHeight: 1.8,
              maxWidth: "320px",
              margin: 0,
            }}
          >
            Linka connecte vos besoins quotidiens à des professionnels locaux vérifiés.
            Rapide, sécurisé, suivi via WhatsApp.
          </p>

          {/* Boutons */}
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "4px" }}>
            {/* Bouton gris clair */}
            <a
              href="#how-it-works"
              id="hero-cta-how"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                padding: "14px 24px",
                borderRadius: "99px",
                background: "#f2f2f2",
                color: "#111",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "14px",
                textDecoration: "none",
                border: "1px solid #e4e4e4",
                transition: "all 0.18s ease",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "#e8e8e8";
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "#f2f2f2";
                el.style.transform = "translateY(0)";
              }}
            >
              Comment ça marche
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>

            {/* Bouton noir */}
            <a
              href="#waitlist"
              id="hero-cta-join"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                padding: "14px 24px",
                borderRadius: "99px",
                background: "#0a0a0a",
                color: "#fff",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "14px",
                textDecoration: "none",
                border: "1px solid transparent",
                transition: "all 0.18s ease",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "#333";
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "#0a0a0a";
                el.style.transform = "translateY(0)";
              }}
            >
              Rejoindre Linka
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
          </div>
        </div>

        {/* ── Colonne droite : Carrousel ── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
            padding: "40px 16px",
          }}
        >
          <ImageStack current={current} />

          {/* Points de pagination */}
          <div
            role="tablist"
            aria-label="Navigation du carrousel"
            style={{ display: "flex", gap: "7px", alignItems: "center" }}
          >
            {SLIDES.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === current}
                aria-label={`Voir ${SLIDES[i].label}`}
                onClick={() => goTo(i)}
                style={{
                  width: i === current ? "22px" : "8px",
                  height: "8px",
                  borderRadius: "99px",
                  background: i === current ? "#0a0a0a" : "#d4d4d4",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
                  outline: "none",
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Responsive styles ── */}
      <style>{`
        @media (max-width: 900px) {
          .hero-inner {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            padding: 0 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
