"use client";

import { useActionState } from "react";
import type { AuthState } from "@/app/actions/auth";

export function AuthForm({
  action,
  children,
  submitLabel,
}: {
  action: (state: AuthState, formData: FormData) => Promise<AuthState>;
  children: React.ReactNode;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form action={formAction} className="mt-6 grid gap-4">
      {children}
      {state.error ? (
        <p className="text-[var(--color-danger)]" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.notice ? <p role="status">{state.notice}</p> : null}
      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? "Please wait…" : submitLabel}
      </button>
    </form>
  );
}
