import NextAuth from "next-auth";
import type { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { API_BASE_URL } from "@/utils/constants";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email et mot de passe requis");
        }

        try {
          // 1. Login pour obtenir les tokens
          const loginResponse = await fetch(`${API_BASE_URL}/api/auth/login`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          });

          const loginData = await loginResponse.json();

          if (!loginResponse.ok) {
            throw new Error(loginData.message || "Échec de la connexion");
          }

          // 2. Récupérer les infos utilisateur avec le token
          const userResponse = await fetch(`${API_BASE_URL}/api/users/me`, {
            method: "GET",
            headers: {
              "Authorization": `Bearer ${loginData.accessToken}`,
            },
          });

          let userData = null;
          if (userResponse.ok) {
            userData = await userResponse.json();
          }

          // Vérifier que l'utilisateur a le rôle admin
          if (userData && !userData.roles?.includes("admin")) {
            throw new Error("Accès refusé. Vous devez être administrateur.");
          }

          return {
            id: userData?._id || userData?.id || credentials.email,
            email: credentials.email,
            name: userData?.fullname || credentials.email,
            accessToken: loginData.accessToken,
            refreshToken: loginData.refreshToken,
            roles: userData?.roles || ["admin"],
          };
        } catch (error: any) {
          console.error("Auth error:", error.message);
          throw new Error(error.message || "Erreur de connexion");
        }
      },
    })
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
        token.roles = user.roles;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.roles = token.roles as string[];
        session.accessToken = token.accessToken as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60, // 24 heures
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };