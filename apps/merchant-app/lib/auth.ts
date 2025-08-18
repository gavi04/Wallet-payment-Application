import CredentialsProvider from "next-auth/providers/credentials";
import db from "@repo/db/client";
import bcrypt from "bcrypt";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        phone: { label: "Phone number", type: "text", placeholder: "1231231231", required: true },
        name: { label: "Name", type: "text" },
        password: { label: "Password", type: "password", required: true }
      },
      async authorize(credentials: any) {
        const hashedPassword = await bcrypt.hash(credentials.password, 10);
        const existing = await db.merchant.findFirst({ where: { number: credentials.phone } });
        if (existing) {
          const ok = await bcrypt.compare(credentials.password, existing.password);
          if (!ok) return null;
          await db.merchantBalance.upsert({
            where: { merchantId: existing.id },
            update: {},
            create: { merchantId: existing.id, amount: 0, locked: 0 }
          });
          return { id: existing.id.toString(), name: existing.name, email: existing.email ?? existing.number };
        }
        // Remove the creation logic from the authorize function
        return null; // Return null if no existing merchant is found
      }
    })
  ],
  pages: {
    signIn: "/signin",
    signOut: "/signin"
  },
  secret: process.env.NEXTAUTH_SECRET || "merchant-secret",
  session: { strategy: 'jwt' as const },
  cookies: {
    sessionToken: {
      name: process.env.NODE_ENV === 'production' ? '__Secure-merchant-next-auth.session-token' : 'merchant-next-auth.session-token',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production'
      }
    },
    csrfToken: {
      name: process.env.NODE_ENV === 'production' ? '__Host-merchant-next-auth.csrf-token' : 'merchant-next-auth.csrf-token',
      options: {
        httpOnly: false,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production'
      }
    },
    callbackUrl: {
      name: 'merchant-next-auth.callback-url',
      options: {
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production'
      }
    },
    state: {
      name: 'merchant-next-auth.state',
      options: {
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production'
      }
    }
  },
  callbacks: {
    async session({ token, session }: any) {
      session.user.id = token.sub;
      return session;
    }
  }
}