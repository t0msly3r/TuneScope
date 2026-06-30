import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { getDb } from "./db";
import * as schema from "@/db/schema";

export const auth = betterAuth({
  baseURL: {
    allowedHosts: ["localhost:3000", "tune-scope-psi.vercel.app"],
    protocol: process.env.NODE_ENV === "development" ? "http" : "https",
    fallback: "https://tune-scope-psi.vercel.app",
  },
  database: drizzleAdapter(getDb(), {
    provider: "pg",
    schema: {
      user: schema.user,
      session: schema.session,
      account: schema.account,
      verification: schema.verification,
    },
    usePlural: false,
  }),
  socialProviders: {
    spotify: {
      clientId: process.env.SPOTIFY_CLIENT_ID!,
      clientSecret: process.env.SPOTIFY_CLIENT_SECRET!,
      scope: ["user-top-read", "user-read-recently-played", "user-read-email", "user-read-private"],
      enabled: true,
    },
  },
});
