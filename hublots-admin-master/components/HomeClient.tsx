'use client'

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import toast from "react-hot-toast";

// Composant Landing pour les utilisateurs non authentifiés
const Landing = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
    <h1 className="text-4xl font-bold mb-4">Bienvenue sur Notre Application</h1>
    <p className="text-xl mb-8">Connectez-vous pour accéder à votre tableau de bord.</p>
    <a href="/login" className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
      Se connecter
    </a>
  </div>
);

export default function HomeClient() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
        toast.success("Connecté avec succès");
      router.push("/dashboard");
    }
  }, [status, router]);

  if (status === "loading") {
    toast.loading("Chargement...");
    return <div>Chargement...</div>;
  }

  if (status === "unauthenticated") {
    return <Landing />;
  }

  return null;
}