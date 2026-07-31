import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Linka — Trouvez un prestataire de confiance près de chez vous",
  description:
    "Linka connecte les clients à des prestataires de services locaux vérifiés : plomberie, électricité, ménage, mécanique, beauté, déménagement. Suivi WhatsApp, paiement sécurisé.",
  keywords: ["services à domicile", "prestataire local", "plombier", "électricien", "Afrique", "Linka"],
  openGraph: {
    title: "Linka — La mise en relation de confiance",
    description: "Trouvez un prestataire vérifié près de chez vous, suivez en temps réel, payez en toute sécurité.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
