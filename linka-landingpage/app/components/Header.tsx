"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Comment ça marche", href: "#comment-ca-marche" },
    { label: "Services", href: "#services" },
    { label: "Prestataires", href: "#prestataires" },
    { label: "Pièces détachées", href: "#marketplace" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
        scrolled
          ? "glass border-b border-white/[0.06] shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div
        className="max-w-7xl mx-auto px-6 flex items-center justify-between h-18"
        style={{ height: "72px" }}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group" aria-label="Linka accueil">
          <LinkaLogoIcon />
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "22px",
              color: "var(--text-primary)",
              letterSpacing: "-0.5px",
            }}
          >
            linka
            <span style={{ color: "var(--gold)" }}>.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors duration-200"
              style={{
                color: "var(--text-secondary)",
                fontFamily: "var(--font-body)",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--text-primary)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-secondary)")}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#waitlist"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: "14px",
              color: "var(--teal)",
              border: "1.5px solid var(--teal)",
              borderRadius: "12px",
              padding: "8px 20px",
              transition: "all 0.2s",
              textDecoration: "none",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--teal)";
              (e.currentTarget as HTMLElement).style.color = "#0F0E17";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.color = "var(--teal)";
            }}
          >
            Devenir prestataire
          </a>
          <a
            href="#waitlist"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "14px",
              color: "#0F0E17",
              background: "var(--coral)",
              borderRadius: "12px",
              padding: "9px 22px",
              transition: "all 0.2s",
              textDecoration: "none",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--coral-light)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--coral)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            Rejoindre Linka
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          id="mobile-menu-btn"
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span
            className="block w-6 h-0.5 transition-all duration-300"
            style={{
              background: "var(--text-primary)",
              transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none",
            }}
          />
          <span
            className="block w-6 h-0.5 transition-all duration-300"
            style={{
              background: "var(--text-primary)",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-6 h-0.5 transition-all duration-300"
            style={{
              background: "var(--text-primary)",
              transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
            }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="lg:hidden glass border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-base font-medium"
                style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 mt-2">
              <a
                href="#waitlist"
                onClick={() => setMenuOpen(false)}
                className="text-center text-sm font-semibold rounded-xl py-3"
                style={{
                  color: "var(--teal)",
                  border: "1.5px solid var(--teal)",
                  fontFamily: "var(--font-display)",
                  textDecoration: "none",
                }}
              >
                Devenir prestataire
              </a>
              <a
                href="#waitlist"
                onClick={() => setMenuOpen(false)}
                className="text-center text-sm font-bold rounded-xl py-3"
                style={{
                  color: "#0F0E17",
                  background: "var(--coral)",
                  fontFamily: "var(--font-display)",
                  textDecoration: "none",
                }}
              >
                Rejoindre Linka
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function LinkaLogoIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Connection line */}
      <line x1="8" y1="24" x2="24" y2="8" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" />
      {/* Bottom circle (client - coral) */}
      <circle cx="8" cy="24" r="5" fill="var(--coral)" />
      {/* Top circle (provider - teal with dark interior) */}
      <circle cx="24" cy="8" r="5" fill="var(--teal)" />
      <circle cx="24" cy="8" r="2.5" fill="#0F0E17" />
    </svg>
  );
}
