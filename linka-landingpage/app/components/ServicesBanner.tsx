"use client";

const services = [
  { icon: "🔧", label: "Plomberie" },
  { icon: "⚡", label: "Électricité" },
  { icon: "🧹", label: "Ménage" },
  { icon: "🚗", label: "Mécanique auto" },
  { icon: "💅", label: "Beauté & coiffure" },
  { icon: "📦", label: "Déménagement" },
  { icon: "🎨", label: "Peinture" },
  { icon: "🌿", label: "Jardinage" },
  { icon: "🖥️", label: "Informatique" },
  { icon: "🍳", label: "Cuisine" },
  { icon: "👶", label: "Garde d'enfants" },
  { icon: "🐕", label: "Animaux" },
  { icon: "📸", label: "Photographie" },
  { icon: "🏗️", label: "Maçonnerie" },
  { icon: "🪟", label: "Vitrage" },
];

// Duplicate for seamless loop
const doubled = [...services, ...services];

export default function ServicesBanner() {
  return (
    <section
      id="services"
      className="relative py-6 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, var(--bg-deep) 0%, var(--bg-panel) 50%, var(--bg-deep) 100%)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, var(--bg-deep), transparent)" }} />
      <div className="absolute inset-y-0 right-0 w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, var(--bg-deep), transparent)" }} />

      <div className="scroll-banner flex gap-4" style={{ width: "max-content" }}>
        {doubled.map((service, i) => (
          <div
            key={i}
            className="flex items-center gap-2 rounded-full px-5 py-2.5 shrink-0 cursor-default select-none transition-all duration-200"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              fontWeight: 500,
              color: "var(--text-secondary)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(43,217,192,0.4)";
              (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
              (e.currentTarget as HTMLElement).style.background = "rgba(43,217,192,0.05)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
              (e.currentTarget as HTMLElement).style.background = "var(--bg-card)";
            }}
          >
            <span role="img" aria-label={service.label} style={{ fontSize: "16px" }}>
              {service.icon}
            </span>
            {service.label}
          </div>
        ))}
      </div>
    </section>
  );
}
