"use client";

export default function MarketplaceBanner() {
  return (
    <section
      id="marketplace"
      className="section-pad"
      style={{ background: "var(--bg-deep)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div
          className="relative overflow-hidden rounded-3xl"
          style={{ padding: "clamp(48px, 8vw, 80px) clamp(32px, 6vw, 80px)" }}
        >
          {/* Gradient background */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,107,74,0.15) 0%, rgba(29,26,41,0.9) 40%, rgba(43,217,192,0.12) 100%)",
              backdropFilter: "blur(4px)",
            }}
          />

          {/* Noise texture overlay */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Decorative circles */}
          <div
            className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-10 blur-2xl"
            style={{ background: "var(--teal)" }}
          />
          <div
            className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full opacity-10 blur-2xl"
            style={{ background: "var(--coral)" }}
          />

          {/* Border */}
          <div
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            {/* Left content */}
            <div className="flex flex-col gap-5 max-w-xl">
              {/* Tag */}
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "rgba(255,200,87,0.12)",
                  border: "1px solid rgba(255,200,87,0.3)",
                  borderRadius: "99px",
                  padding: "5px 14px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  fontWeight: 500,
                  color: "var(--gold)",
                  letterSpacing: "0.5px",
                  textTransform: "uppercase",
                  width: "fit-content",
                }}
              >
                🛒 Marché de pièces détachées
              </span>

              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "clamp(28px, 4vw, 46px)",
                  letterSpacing: "-1.5px",
                  color: "var(--bg-deep)",
                  lineHeight: 1.1,
                }}
              >
                Besoin de pièces{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, var(--coral), var(--gold))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  détachées ?
                </span>
              </h2>

              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "16px",
                  color: "var(--bg-card)",
                  lineHeight: 1.7,
                }}
              >
                Notre marketplace intégrée connecte prestataires et clients aux meilleures
                boutiques locales. Trouvez la pièce dont vous avez besoin, au bon prix,
                livrée rapidement.
              </p>

              {/* Stats row */}
              <div className="flex flex-wrap gap-6 mt-2">
                {[
                  { val: "500+", label: "Boutiques partenaires" },
                  { val: "10k+", label: "Références de pièces" },
                  { val: "24h", label: "Livraison rapide" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 800,
                        fontSize: "24px",
                        color: "var(--bg-card)",
                        letterSpacing: "-1px",
                        background: "linear-gradient(135deg, var(--coral), var(--gold))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {stat.val}
                    </p>
                    <p
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "12px",
                        color: "var(--bg-card)",
                      }}
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: CTA block */}
            <div
              className="flex flex-col gap-5 items-start lg:items-end shrink-0"
            >
              {/* Category pills preview */}
              <div className="flex flex-wrap gap-2 lg:justify-end">
                {["🔩 Plomberie", "⚙️ Auto", "💡 Électricité", "🖨️ Informatique"].map((cat) => (
                  <span
                    key={cat}
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "99px",
                      padding: "5px 14px",
                      fontFamily: "var(--font-body)",
                      fontSize: "12px",
                      color: "var(--bg-card)",
                      fontWeight: 500,
                    }}
                  >
                    {cat}
                  </span>
                ))}
              </div>

              <a
                href="#waitlist"
                id="marketplace-cta"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "15px",
                  color: "#0F0E17",
                  background: "linear-gradient(135deg, var(--coral), var(--gold))",
                  borderRadius: "14px",
                  padding: "14px 32px",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.2s",
                  boxShadow: "0 8px 32px rgba(255,107,74,0.4)",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px) scale(1.02)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 48px rgba(255,107,74,0.55)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0) scale(1)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(255,107,74,0.4)";
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" x2="21" y1="6" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                Explorer le marché
              </a>

              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "12px",
                  color: "var(--bg-card)",
                  textAlign: "right",
                }}
              >
                Bientôt disponible · Rejoignez la liste d&apos;attente
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
