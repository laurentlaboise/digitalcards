import Link from "next/link";
import { MarketingShell } from "@/components/MarketingShell";
import { AuthForm } from "@/components/AuthForm";
import { registerAction } from "@/app/actions/auth";

export const metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <MarketingShell>
      <section className="mx-auto max-w-md px-4 py-12">
        <h1 className="font-heading text-4xl">Create account</h1>
        <p className="mt-2 text-[var(--color-muted)]">
          Email and password. Checkout stays off until a billing rail is configured.
        </p>
        <AuthForm action={registerAction} submitLabel="Create account">
          <label className="field">
            Name
            <input name="name" autoComplete="name" required />
          </label>
          <label className="field">
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label className="field">
            Password
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>
        </AuthForm>
        <p className="mt-4 text-sm">
          Already have an account? <Link href="/login">Log in</Link>
        </p>
      </section>
    </MarketingShell>
  );
}
