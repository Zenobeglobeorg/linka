"use client";

import { useEffect, useRef, useState } from "react";

const MESSAGES = [
  {
    id: 1,
    type: "in",
    sender: "Linka",
    text: "✅ Votre réservation est confirmée !\n\nMoussa D. (Plombier ⭐ 4.8) interviendra chez vous aujourd'hui.",
    time: "09:04",
    delay: 800,
  },
  {
    id: 2,
    type: "in",
    sender: "Linka",
    text: "🚗 Moussa est en route vers chez vous.\nTemps estimé : ~12 minutes.",
    time: "09:31",
    delay: 2200,
  },
  {
    id: 3,
    type: "in",
    sender: "Linka",
    text: "📍 Moussa est arrivé à votre adresse.",
    time: "09:43",
    delay: 3600,
  },
  {
    id: 4,
    type: "out",
    sender: "Vous",
    text: "Super, je viens ouvrir ! 👋",
    time: "09:44",
    delay: 4400,
  },
  {
    id: 5,
    type: "in",
    sender: "Linka",
    text: "🎉 Prestation terminée !\n\nValidez et payez le solde de 15 000 F pour libérer le paiement à Moussa.",
    time: "11:20",
    delay: 5600,
  },
];

const benefits = [
  {
    icon: "🔔",
    title: "Notifications à chaque étape",
    desc: "Confirmation, départ, arrivée, fin — vous ne manquez rien.",
  },
  {
    icon: "📱",
    title: "Zéro application supplémentaire",
    desc: "Tout se passe sur WhatsApp, que vous connaissez déjà.",
  },
  {
    icon: "⚡",
    title: "Réponse en temps réel",
    desc: "Messages instantanés dès qu'un statut change.",
  },
  {
    icon: "🔒",
    title: "Paiement auto après validation",
    desc: "Le prestataire est payé seulement après votre accord.",
  },
];

export default function WhatsAppSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleCount, setVisibleCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            setStarted(true);
            const reveals = entry.target.querySelectorAll(".reveal");
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 120);
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [started]);

  // Sequential bubble reveal
  useEffect(() => {
    if (!started) return;
    MESSAGES.forEach((msg) => {
      setTimeout(() => {
        setVisibleCount((c) => Math.max(c, msg.id));
      }, msg.delay);
    });
  }, [started]);

  return (
    <section
      id="suivi-whatsapp"
      ref={sectionRef}
      className="section-pad"
      style={{ background: "var(--bg-panel)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Phone Mockup */}
          <div className="reveal flex justify-center lg:justify-start">
            <div
              className="relative"
              style={{ width: "300px" }}
            >
              {/* Phone shell */}
              <div
                style={{
                  background: "#1A1A1A",
                  borderRadius: "40px",
                  padding: "12px",
                  border: "2px solid #333",
                  boxShadow: "0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)",
                }}
              >
                {/* Notch */}
                <div
                  style={{
                    background: "#111",
                    borderRadius: "28px",
                    overflow: "hidden",
                  }}
                >
                  {/* Status bar */}
                  <div
                    className="flex justify-between items-center px-5 py-2"
                    style={{ background: "#075E54" }}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#fff" }}>9:04</span>
                    <div className="flex gap-1">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(255,255,255,0.6)" }} />
                    </div>
                  </div>

                  {/* WhatsApp Header */}
                  <div
                    className="flex items-center gap-3 px-4 py-3"
                    style={{ background: "#075E54" }}
                  >
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-base font-bold"
                      style={{ background: "#2BD9C0", color: "#0F0E17" }}
                    >
                      L
                    </div>
                    <div>
                      <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "13px", color: "#fff" }}>
                        Linka Suivi
                      </p>
                      <p style={{ fontFamily: "var(--font-body)", fontSize: "10px", color: "rgba(255,255,255,0.7)" }}>
                        en ligne
                      </p>
                    </div>
                  </div>

                  {/* Chat area */}
                  <div
                    className="px-3 py-4 flex flex-col gap-2.5 overflow-hidden"
                    style={{
                      background: "#0D1117",
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5L55 20L55 40L30 55L5 40L5 20Z' fill='none' stroke='%23ffffff05' stroke-width='1'/%3E%3C/svg%3E")`,
                      minHeight: "320px",
                    }}
                  >
                    {/* Date badge */}
                    <div className="flex justify-center">
                      <span
                        style={{
                          background: "rgba(255,255,255,0.08)",
                          borderRadius: "99px",
                          padding: "3px 12px",
                          fontFamily: "var(--font-mono)",
                          fontSize: "10px",
                          color: "rgba(255,255,255,0.4)",
                        }}
                      >
                        Aujourd&apos;hui
                      </span>
                    </div>

                    {/* Typing indicator shown before first message */}
                    {visibleCount === 0 && (
                      <div className="flex items-end gap-2">
                        <div
                          className="wa-bubble wa-bubble-in flex gap-1 items-center"
                          style={{ padding: "10px 16px" }}
                        >
                          <div className="typing-dot w-1.5 h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.5)", animationDelay: "0s" }} />
                          <div className="typing-dot w-1.5 h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.5)", animationDelay: "0.2s" }} />
                          <div className="typing-dot w-1.5 h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.5)", animationDelay: "0.4s" }} />
                        </div>
                      </div>
                    )}

                    {/* Messages */}
                    {MESSAGES.filter((m) => m.id <= visibleCount).map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.type === "out" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`bubble-appear wa-bubble ${msg.type === "in" ? "wa-bubble-in" : "wa-bubble-out"}`}
                          style={{ animationDelay: "0ms" }}
                        >
                          <p style={{ whiteSpace: "pre-line", fontSize: "12px" }}>{msg.text}</p>
                          <p
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: "9px",
                              color: "rgba(255,255,255,0.4)",
                              textAlign: "right",
                              marginTop: "4px",
                            }}
                          >
                            {msg.time} {msg.type === "out" && "✓✓"}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Input bar */}
                  <div
                    className="flex items-center gap-2 px-3 py-2.5"
                    style={{ background: "#1F2C34" }}
                  >
                    <div
                      className="flex-1 rounded-full py-2 px-4"
                      style={{
                        background: "#2A3942",
                        fontFamily: "var(--font-body)",
                        fontSize: "11px",
                        color: "rgba(255,255,255,0.3)",
                      }}
                    >
                      Message
                    </div>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{ background: "#00A884" }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                        <path d="M12 1a11 11 0 1 0 11 11A11 11 0 0 0 12 1zm4.94 7.17-5.5 9a.5.5 0 0 1-.88 0L8.5 12.7a.5.5 0 0 1 .88-.5l1.75 3 5-8.17a.5.5 0 1 1 .82.57 .5.5 0 0 1-.01-.43z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative glow behind phone */}
              <div
                className="absolute -z-10 blur-3xl"
                style={{
                  width: "250px",
                  height: "250px",
                  background: "radial-gradient(circle, rgba(43,217,192,0.2) 0%, transparent 70%)",
                  bottom: "-50px",
                  left: "50%",
                  transform: "translateX(-50%)",
                }}
              />
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="flex flex-col gap-8">
            <div className="reveal">
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "rgba(37,211,102,0.1)",
                  border: "1px solid rgba(37,211,102,0.25)",
                  borderRadius: "99px",
                  padding: "6px 16px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  fontWeight: 500,
                  color: "#25D366",
                  letterSpacing: "0.5px",
                  textTransform: "uppercase",
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#25D366">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                </svg>
                Intégration WhatsApp
              </span>
            </div>

            <div className="reveal">
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "clamp(28px, 4vw, 46px)",
                  letterSpacing: "-1.5px",
                  color: "var(--text-primary)",
                  lineHeight: 1.1,
                }}
              >
                Le suivi WhatsApp,{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #25D366, var(--teal))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  la simplicité incarnée.
                </span>
              </h2>
            </div>

            <p
              className="reveal"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "16px",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
              }}
            >
              Plus besoin d&apos;une application de tracking séparée. Linka vous tient informé en
              temps réel directement sur WhatsApp : confirmations, mises à jour et factures
              directement dans vos conversations.
            </p>

            {/* Benefits list */}
            <ul className="flex flex-col gap-4">
              {benefits.map((b, i) => (
                <li
                  key={b.title}
                  className="reveal flex items-start gap-4"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                    style={{
                      background: "rgba(37,211,102,0.1)",
                      border: "1px solid rgba(37,211,102,0.2)",
                    }}
                  >
                    {b.icon}
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 700,
                        fontSize: "15px",
                        color: "var(--text-primary)",
                        marginBottom: "2px",
                      }}
                    >
                      {b.title}
                    </p>
                    <p
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "13px",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {b.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
