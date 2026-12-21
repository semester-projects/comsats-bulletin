import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { sendMail } from "@/lib/mailer";

const baseURL =
  process.env.BETTER_AUTH_URL?.trim() ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

const secret =
  process.env.BETTER_AUTH_SECRET?.trim() ||
  process.env.BULLETIN_ADMIN_TOKEN?.trim() ||
  "dev-only-better-auth-secret-minimum-32-chars";

export const auth = betterAuth({
  appName: "COMSATS Bulletin",
  baseURL,
  secret,
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema,
  }),
  user: {
    additionalFields: {
      regNo: {
        type: "string",
        required: false,
      },
      role: {
        type: "string",
        defaultValue: "student",
        input: false,
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    async sendResetPassword({ user, url }) {
      await sendMail({
        to: user.email,
        subject: "Reset your COMSATS Bulletin password",
        actionUrl: url,
        text: `Reset your password using this link: ${url}`,
        html: `<p>Use the link below to reset your COMSATS Bulletin password:</p><p><a href="${url}">Reset password</a></p>`,
      });
    },
  },
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    async sendVerificationEmail({ user, url }) {
      await sendMail({
        to: user.email,
        subject: "Verify your COMSATS Bulletin email",
        actionUrl: url,
        text: `Verify your email address using this link: ${url}`,
        html: `<p>Confirm your COMSATS Bulletin account by opening this link:</p><p><a href="${url}">Verify email</a></p>`,
      });
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5,
    },
  },
  rateLimit: {
    enabled: true,
    window: 60,
    max: 30,
  },
  trustedOrigins: [
    baseURL,
    "http://localhost:3000",
    "https://comsats-bulletin.vercel.app",
  ],
});
