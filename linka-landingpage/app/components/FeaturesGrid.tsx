"use client";

import { useEffect, useRef } from "react";

const features = [
  {
    id: "geoloc",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: "Recherche géolocalisée",
    description:
      "Trouvez des prestataires disponibles dans votre quartier, triés par distance et temps d'intervention estimé.",
    accent: "var(--coral)",
    accentBg: "rgba(255,107,74,0.08)",
    accentBorder: "rgba(255,107,74,0.18)",
    tag: "Géolocalisation",
  },
  {
    id: "profiles",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m9 12 2 2 4-4" />
        <path d="M12 3a9 9 0 1 0 0 18A9 9 0 0 0 12 3z" />
      </svg>
    ),
    title: "Profils vérifiés & notés",
    description:
      "Chaque prestataire passe par un processus de vérification d'identité et de compétence. Les avis sont réels, laissés par de vrais clients.",
    accent: "var(--teal)",
    accentBg: "rgba(43,217,192,0.08)",
    accentBorder: "rgba(43,217,192,0.18)",
    tag: "Confiance",
  },
  {
    id: "payment",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <line x1="2" x2="22" y1="10" y2="10" />
        <path d="M6 15h2M10 15h4" />
      </svg>
    ),
    title: "Paiement sécurisé & échelonné",
    description:
      "Payez un acompte à la réservation, puis le solde uniquement après avoir validé la prestation. Votre argent est protégé à chaque étape.",
    accent: "var(--gold)",
    accentBg: "rgba(255,200,87,0.08)",
    accentBorder: "rgba(255,200,87,0.18)",
    tag: "Sécurité",
  },
  {
    id: "tracking",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="3 11 22 2 13 21 11 13 3 11" />
      </svg>
    ),
    title: "Suivi en temps réel",
    description:
      "Recevez des notifications WhatsApp à chaque étape : confirmation, départ, arrivée et fin de prestation. Vous êtes toujours informé.",
    accent: "#A78BFA",
    accentBg: "rgba(167,139,250,0.08)",
    accentBorder: "rgba(167,139,250,0.18)",
    tag: "Temps réel",
  },
];

export default function FeaturesGrid() {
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pad"
      style={{ background: "var(--bg-deep)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              fontWeight: 500,
              color: "#A78BFA",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Fonctionnalités clés
          </span>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(32px, 5vw, 52px)",
              letterSpacing: "-1.5px",
              color: "var(--text-primary)",
              marginTop: "12px",
              lineHeight: 1.1,
            }}
          >
            Tout ce dont vous avez besoin,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, var(--teal), #7B61FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              au même endroit
            </span>
          </h2>
        </div>

        {/* 2x2 Grid */}
        <div className="grid sm:grid-cols-2 gap-5">
          {features.map((feature, i) => (
            <div
              key={feature.id}
              id={`feature-${feature.id}`}
              className="reveal group"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div
                className="h-full rounded-2xl p-7 transition-all duration-300 group-hover:-translate-y-1 relative overflow-hidden"
                style={{
                  background: "var(--bg-panel)",
                  border: `1px solid ${feature.accentBorder}`,
                }}
              >
                {/* Subtle background glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse at top left, ${feature.accentBg} 0%, transparent 70%)`,
                  }}
                />

                <div className="relative z-10">
                  {/* Tag */}
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      background: feature.accentBg,
                      color: feature.accent,
                      borderRadius: "99px",
                      padding: "3px 11px",
                      fontFamily: "var(--font-mono)",
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "0.5px",
                      marginBottom: "20px",
                    }}
                  >
                    {feature.tag}
                  </span>

                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{
                      background: feature.accentBg,
                      border: `1px solid ${feature.accentBorder}`,
                      color: feature.accent,
                    }}
                  >
                    {feature.icon}
                  </div>

                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: "20px",
                      color: "var(--text-primary)",
                      letterSpacing: "-0.5px",
                      marginBottom: "10px",
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "14px",
                      color: "var(--text-secondary)",
                      lineHeight: 1.7,
                    }}
                  >
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
