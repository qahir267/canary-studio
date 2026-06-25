import { getServerSession, type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { z } from "zod";
import { authService } from "@/services/domain/auth-service";
import { env } from "@/lib/env";

const credentialSchema = z.object({
  email: z.string().email().optional(),
  password: z.string().min(8).optional(),
  guest: z.string().optional(),
});

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  secret: env.AUTH_SECRET ?? "canary-dev-secret",
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        guest: { label: "Guest", type: "text" },
      },
      async authorize(rawCredentials) {
        const credentials = credentialSchema.parse(rawCredentials);

        if (credentials.guest === "true") {
          const guest = await authService.createGuestUser();
          return {
            id: guest.id,
            email: guest.email,
            name: guest.name,
          };
        }

        if (!credentials.email || !credentials.password) {
          return null;
        }

        const user = await authService.loginUser({
          email: credentials.email,
          password: credentials.password,
        });

        return {
          id: user.id,
          email: user.email,
          name: user.name,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user?.id) {
        token.userId = user.id;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user && typeof token.userId === "string") {
        session.user.id = token.userId;
      }

      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
};

export function auth() {
  return getServerSession(authOptions);
}
