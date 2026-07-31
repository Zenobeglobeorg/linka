"use client";

import { useEffect, useRef } from "react";

const steps = [
  {
    num: "01",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    ),
    title: "Recherchez",
    description:
      "Décrivez votre besoin, choisissez la catégorie de service et laissez Linka identifier les meilleurs prestataires disponibles près de chez vous.",
    accent: "var(--coral)",
    accentBg: "rgba(255,107,74,0.08)",
    accentBorder: "rgba(255,107,74,0.2)",
  },
  {
    num: "02",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
        <line x1="16" x2="16" y1="2" y2="6" />
        <line x1="8" x2="8" y1="2" y2="6" />
        <line x1="3" x2="21" y1="10" y2="10" />
        <path d="M8 14h.01" />
        <path d="M12 14h.01" />
        <path d="M16 14h.01" />
        <path d="M8 18h.01" />
        <path d="M12 18h.01" />
      </svg>
    ),
    title: "Réservez",
    description:
      "Choisissez votre prestataire, sélectionnez la date, l'heure et confirmez votre adresse. Versez un acompte pour sécuriser votre réservation.",
    accent: "var(--teal)",
    accentBg: "rgba(43,217,192,0.08)",
    accentBorder: "rgba(43,217,192,0.2)",
  },
  {
    num: "03",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    title: "Suivez & payez",
    description:
      "Suivez votre prestataire en temps réel via WhatsApp. À la fin de la prestation, payez le solde en toute confiance après validation.",
    accent: "var(--gold)",
    accentBg: "rgba(255,200,87,0.08)",
    accentBorder: "rgba(255,200,87,0.2)",
  },
];

export default function HowItWorks() {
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
      id="comment-ca-marche"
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
              color: "var(--teal)",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Processus simplifié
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
            Comment ça marche ?
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              color: "var(--text-secondary)",
              marginTop: "16px",
              maxWidth: "500px",
              margin: "16px auto 0",
            }}
          >
            Trois étapes simples pour transformer votre besoin en solution.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="reveal relative group"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Connector line (between cards, desktop) */}
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-14 right-0 w-6 h-px translate-x-3 z-10"
                  style={{ background: "var(--border)" }}
                />
              )}

              <div
                className="h-full rounded-2xl p-7 transition-all duration-300 cursor-default group-hover:-translate-y-1"
                style={{
                  background: "var(--bg-panel)",
                  border: `1px solid ${step.accentBorder}`,
                }}
              >
                {/* Step number */}
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "12px",
                    fontWeight: 500,
                    color: step.accent,
                    letterSpacing: "2px",
                    opacity: 0.7,
                  }}
                >
                  {step.num}
                </span>

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mt-4 mb-5"
                  style={{
                    background: step.accentBg,
                    border: `1px solid ${step.accentBorder}`,
                    color: step.accent,
                  }}
                >
                  {step.icon}
                </div>

                {/* Content */}
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "22px",
                    color: "var(--text-primary)",
                    letterSpacing: "-0.5px",
                    marginBottom: "12px",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                  }}
                >
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
