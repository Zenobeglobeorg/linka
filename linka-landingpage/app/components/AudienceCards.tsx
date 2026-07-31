"use client";

import { useEffect, useRef } from "react";

const audiences = [
  {
    id: "clients",
    tag: "Pour les clients",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    title: "Trouvez le bon prestataire, sans stress",
    description:
      "Recherchez selon votre localisation, comparez les profils vérifiés, lisez les avis authentiques et réservez en quelques clics. Payez après confirmation de la prestation.",
    cta: "Trouver un service →",
    ctaHref: "#waitlist",
    accent: "var(--coral)",
    accentBg: "rgba(255,107,74,0.07)",
    accentBorder: "rgba(255,107,74,0.2)",
    tagBg: "rgba(255,107,74,0.1)",
    tagColor: "var(--coral)",
    perks: ["Prestataires vérifiés", "Paiement sécurisé", "Suivi temps réel"],
  },
  {
    id: "prestataires",
    tag: "Pour les prestataires",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: "Développez votre activité, augmentez vos revenus",
    description:
      "Créez votre profil pro, définissez votre zone d'intervention et vos disponibilités. Recevez des demandes qualifiées et gérez vos prestations depuis l'application.",
    cta: "Devenir prestataire →",
    ctaHref: "#waitlist",
    accent: "var(--teal)",
    accentBg: "rgba(43,217,192,0.07)",
    accentBorder: "rgba(43,217,192,0.2)",
    tagBg: "rgba(43,217,192,0.1)",
    tagColor: "var(--teal)",
    perks: ["Visibilité accrue", "Gestion simplifiée", "Revenus directs"],
  },
  {
    id: "partenaires",
    tag: "Pour les partenaires",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    title: "Vendez vos pièces détachées à une audience qualifiée",
    description:
      "Intégrez votre boutique au marché Linka et touchez directement les prestataires et clients qui ont besoin de vos pièces détachées et fournitures.",
    cta: "Rejoindre le marché →",
    ctaHref: "#marketplace",
    accent: "var(--gold)",
    accentBg: "rgba(255,200,87,0.07)",
    accentBorder: "rgba(255,200,87,0.2)",
    tagBg: "rgba(255,200,87,0.1)",
    tagColor: "var(--gold)",
    perks: ["Marché intégré", "Clientèle ciblée", "Mise en avant"],
  },
];

export default function AudienceCards() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll(".reveal");
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 120);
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
      id="prestataires"
      ref={sectionRef}
      className="section-pad"
      style={{ background: "var(--bg-panel)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              fontWeight: 500,
              color: "var(--coral)",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Pour tout le monde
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
            Linka, conçu pour vous
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {audiences.map((audience, i) => (
            <div
              key={audience.id}
              id={`audience-${audience.id}`}
              className="reveal group"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div
                className="h-full rounded-2xl p-7 flex flex-col gap-5 transition-all duration-300 group-hover:-translate-y-1.5"
                style={{
                  background: audience.accentBg,
                  border: `1px solid ${audience.accentBorder}`,
                }}
              >
                {/* Tag */}
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    background: audience.tagBg,
                    color: audience.tagColor,
                    borderRadius: "99px",
                    padding: "4px 12px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    fontWeight: 500,
                    letterSpacing: "0.5px",
                    width: "fit-content",
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: audience.accent }}
                  />
                  {audience.tag}
                </span>

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: "var(--bg-card)",
                    border: `1px solid ${audience.accentBorder}`,
                    color: audience.accent,
                  }}
                >
                  {audience.icon}
                </div>

                {/* Title & description */}
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: "20px",
                      color: "var(--text-primary)",
                      letterSpacing: "-0.5px",
                      marginBottom: "10px",
                      lineHeight: 1.3,
                    }}
                  >
                    {audience.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "14px",
                      color: "var(--text-secondary)",
                      lineHeight: 1.7,
                    }}
                  >
                    {audience.description}
                  </p>
                </div>

                {/* Perks */}
                <ul className="flex flex-col gap-2">
                  {audience.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-center gap-2"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "13px",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={audience.accent}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m9 12 2 2 4-4" />
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                      {perk}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={audience.ctaHref}
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "14px",
                    color: audience.accent,
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    marginTop: "auto",
                    transition: "gap 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.gap = "8px";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.gap = "4px";
                  }}
                >
                  {audience.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
