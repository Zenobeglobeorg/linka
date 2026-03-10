import NextAuth from "next-auth"
import { NextAuthUser } from "./types" // Ajustez le chemin d'importation selon votre structure de projet

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      image?: string | null
      roles?: string[]
    }
    accessToken?: string
  }

  interface User {
    id: string
    email: string
    name?: string
    accessToken?: string
    refreshToken?: string
    roles?: string[]
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string
    accessToken?: string
    refreshToken?: string
    roles?: string[]
  }
}