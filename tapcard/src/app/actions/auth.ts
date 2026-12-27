"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  createPasswordReset,
  createSession,
  destroySession,
  hashPassword,
  verifyPassword,
} from "@/lib/auth";
import { isOperatorEmail } from "@/lib/app-url";
import { logEvent } from "@/lib/log";
import { loginSchema, registerSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";

export type AuthState = { error?: string; notice?: string };

export async function registerAction(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: "Enter your name, a valid email, and a password of at least 8 characters." };
  }
  const email = parsed.data.email.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "That email already has an account. Log in instead." };
  }
  const user = await prisma.user.create({
    data: {
      email,
      name: parsed.data.name,
      passwordHash: await hashPassword(parsed.data.password),
      role: isOperatorEmail(email) ? "operator" : "owner",
      subscriptionStatus: "try",
    },
  });
  const startsAt = new Date();
  const endsAt = new Date(startsAt.getTime() + 30 * 24 * 60 * 60 * 1000);
  await prisma.subscription.create({
    data: { userId: user.id, kind: "try", startsAt, endsAt },
  });
  await createSession(user.id);
  logEvent("auth.register", { userId: user.id });
  redirect("/dashboard");
}

export async function loginAction(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const limited = rateLimit(`login:${String(formData.get("email") ?? "")}`, 8, 15 * 60 * 1000);
  if (!limited.ok) {
    return { error: "Too many login attempts. Wait a few minutes and try again." };
  }
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: "Enter a valid email and password." };
  }
  const user = await prisma.user.findUnique({
    where: { email: parsed.data.email.toLowerCase() },
  });
  if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
    logEvent("auth.login_failed", { email: parsed.data.email.toLowerCase() });
    return { error: "Email or password is not correct." };
  }
  await createSession(user.id);
  logEvent("auth.login", { userId: user.id });
  redirect("/dashboard");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/");
}

export async function forgotPasswordAction(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const user = email ? await prisma.user.findUnique({ where: { email } }) : null;
  if (user) {
    await createPasswordReset(user.id);
    logEvent("auth.reset_requested", { userId: user.id });
  }
  if (!process.env.MAIL_FROM) {
    return {
      notice:
        "Password reset mail is not configured yet. Ask the operator to reset access until a mail path is named.",
    };
  }
  return {
    notice: "If that email has an account, a reset link will be sent.",
  };
}
