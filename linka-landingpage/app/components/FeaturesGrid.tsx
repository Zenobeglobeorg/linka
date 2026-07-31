"use client";

import { useEffect, useState, useRef, useCallback } from "react";

/* ── Données ──────────────────────────────────────────────────── */
const FEATURES = [
  {
    id: "geoloc",
    num: "01",
    title: "Recherche géolocalisée",
    label: "RECHERCHE GÉOLOCALISÉE",
    description:
      "Trouvez des prestataires disponibles dans votre quartier, triés par distance et temps d'intervention estimé. Plus besoin de chercher loin.",
    img: "/features/geoloc.png",
    showCta: true,
  },
  {
    id: "profiles",
    num: "02",
    title: "Profils vérifiés & notés",
    label: "PROFILS VÉRIFIÉS & NOTÉS",
    description:
      "Chaque prestataire est vérifié par nos équipes. Les avis sont laissés uniquement par de vrais clients après une prestation complète.",
    img: "/features/profiles.png",
    showCta: false,
  },
  {
    id: "payment",
    num: "03",
    title: "Paiement sécurisé",
    label: "PAIEMENT SÉCURISÉ",
    description:
      "Payez un acompte à la réservation, le solde uniquement après validation. Votre argent est protégé à chaque étape de l'intervention.",
    img: "/features/payment.png",
    showCta: false,
  },
  {
    id: "tracking",
    num: "04",
    title: "Suivi en temps réel",
    label: "SUIVI EN TEMPS RÉEL",
    description:
      "Suivez l'avancement de votre prestataire en direct : confirmation, départ, arrivée, et fin de mission. Vous n'attendez plus dans le flou.",
    img: "/features/tracking.png",
    showCta: false,
  },
  {
    id: "whatsapp",
    num: "05",
    title: "Notifications WhatsApp",
    label: "NOTIFICATIONS WHATSAPP",
    description:
      "Recevez chaque mise à jour directement sur WhatsApp, l'app que vous utilisez déjà. Aucune nouvelle application à installer.",
    img: "/features/whatsapp.png",
    showCta: false,
  },
];

/* ── Panneau image gauche ─────────────────────────────────────── */
function ImagePanel({ active }: { active: number }) {
  const [displayed, setDisplayed] = useState(active);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (active === displayed) return;
    setFading(true);
    const t = setTimeout(() => {
      setDisplayed(active);
      setFading(false);
    }, 220);
    return () => clearTimeout(t);
  }, [active, displayed]);

  const feat = FEATURES[displayed];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Image */}
      <div
        style={{
          borderRadius: "16px",
          overflow: "hidden",
          aspectRatio: "3/4",
          width: "100%",
          maxWidth: "380px",
          position: "relative",
          background: "#f2f2f2",
          flexShrink: 0,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={feat.img}
          alt={feat.label}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            opacity: fading ? 0 : 1,
            transition: "opacity 0.22s ease",
          }}
        />
      </div>

      {/* Label + description */}
      <div
        style={{
          opacity: fading ? 0 : 1,
          transition: "opacity 0.22s ease",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            color: "#aaa",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            marginBottom: "10px",
          }}
        >
          {feat.label}
        </p>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "15px",
            color: "#555",
            lineHeight: 1.75,
            maxWidth: "340px",
          }}
        >
          {feat.description}
        </p>

        {/* CTA discret — seulement pour le premier élément */}
        {feat.showCta && (
          <a
            href="#waitlist"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              marginTop: "18px",
              padding: "9px 18px",
              borderRadius: "99px",
              background: "#f2f2f2",
              border: "1px solid #e4e4e4",
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: "13px",
              color: "#333",
              textDecoration: "none",
              transition: "background 0.18s, transform 0.15s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "#e8e8e8";
              el.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "#f2f2f2";
              el.style.transform = "translateY(0)";
            }}
          >
            En savoir plus
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}

/* ── Composant principal ──────────────────────────────────────── */
export default function FeaturesGrid() {
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((a) => (a + 1) % FEATURES.length);
    }, 4000);
  }, []);

  // Auto-cycle
  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [resetTimer]);

  const handleActivate = (i: number) => {
    setActive(i);
    resetTimer();
  };

  return (
    <section
      id="features"
      style={{
        background: "#ffffff",
        padding: "100px 0",
        borderTop: "1px solid #ebebeb",
      }}
    >
      <div
        style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "0 40px",
        }}
      >
        {/* ── En-tête ── */}
        <div style={{ marginBottom: "64px" }}>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              fontWeight: 500,
              color: "#aaa",
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginBottom: "14px",
            }}
          >
            Fonctionnalités clés
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(32px, 4vw, 52px)",
              letterSpacing: "-2px",
              color: "#0a0a0a",
              lineHeight: 1.05,
              maxWidth: "560px",
              margin: 0,
            }}
          >
            Tout ce dont vous avez besoin,{" "}
            <span style={{ color: "#FF6B4A" }}>au même endroit.</span>
          </h2>
        </div>

        {/* ── Layout 2 colonnes ── */}
        <div
          className="features-grid-inner"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "start",
          }}
        >
          {/* ── Colonne gauche : image + description ── */}
          <div className="features-image-col">
            <ImagePanel active={active} />
          </div>

          {/* ── Colonne droite : liste verticale ── */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              paddingTop: "4px",
            }}
          >
            {FEATURES.map((feat, i) => {
              const isActive = i === active;
              return (
                <div key={feat.id}>
                  <button
                    id={`feature-btn-${feat.id}`}
                    aria-pressed={isActive}
                    onClick={() => handleActivate(i)}
                    onMouseEnter={() => handleActivate(i)}
                    style={{
                      width: "100%",
                      background: "none",
                      border: "none",
                      padding: "28px 0",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "16px",
                      textAlign: "left",
                      outline: "none",
                      transition: "opacity 0.28s ease",
                      opacity: isActive ? 1 : 0.38,
                    }}
                  >
                    {/* Titre */}
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 800,
                        fontSize: "clamp(26px, 2.8vw, 40px)",
                        letterSpacing: "-1.5px",
                        color: "#0a0a0a",
                        lineHeight: 1.05,
                        transition: "color 0.28s ease",
                      }}
                    >
                      {feat.title}
                    </span>

                    {/* Numéro entre accolades */}
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "13px",
                        fontWeight: 500,
                        color: isActive ? "#FF6B4A" : "#bbb",
                        flexShrink: 0,
                        transition: "color 0.28s ease",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {`{${feat.num}}`}
                    </span>
                  </button>

                  {/* Séparateur fin */}
                  {i < FEATURES.length - 1 && (
                    <div
                      style={{
                        height: "1px",
                        background: "#ebebeb",
                        width: "100%",
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Responsive ── */}
      <style>{`
        @media (max-width: 860px) {
          .features-grid-inner {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .features-image-col {
            order: -1;
          }
          .features-image-col img {
            max-width: 100% !important;
          }
        }
        @media (max-width: 860px) {
          .features-grid-inner > div:first-child img {
            border-radius: 14px;
          }
        }
      `}</style>
    </section>
  );
}
