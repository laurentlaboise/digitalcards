import Link from "next/link";
import { MarketingShell } from "@/components/MarketingShell";
import { AuthForm } from "@/components/AuthForm";
import { loginAction } from "@/app/actions/auth";

export const metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <MarketingShell>
      <section className="mx-auto max-w-md px-4 py-12">
        <h1 className="font-heading text-4xl">Log in</h1>
        <AuthForm action={loginAction} submitLabel="Log in">
          <label className="field">
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label className="field">
            Password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>
        </AuthForm>
        <p className="mt-4 text-sm">
          <Link href="/forgot-password">Forgot password</Link>
          {" · "}
          <Link href="/register">Create account</Link>
        </p>
      </section>
    </MarketingShell>
  );
}
