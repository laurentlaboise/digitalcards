import { MarketingShell } from "@/components/MarketingShell";
import { AuthForm } from "@/components/AuthForm";
import { forgotPasswordAction } from "@/app/actions/auth";

export const metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <MarketingShell>
      <section className="mx-auto max-w-md px-4 py-12">
        <h1 className="font-heading text-4xl">Forgot password</h1>
        <AuthForm action={forgotPasswordAction} submitLabel="Request reset">
          <label className="field">
            Email
            <input name="email" type="email" required />
          </label>
        </AuthForm>
      </section>
    </MarketingShell>
  );
}
