"use client";

import { useActionState } from "react";
import { createDesignRequestAction, type FormState } from "@/app/actions/cards";

export function DesignRequestForm({ cardId }: { cardId?: string }) {
  const [state, action, pending] = useActionState(
    createDesignRequestAction,
    {} as FormState,
  );
  return (
    <form action={action} className="mt-6 grid gap-4">
      {cardId ? <input type="hidden" name="cardId" value={cardId} /> : null}
      <label className="field">
        What should the person design?
        <textarea name="notes" required minLength={8} />
      </label>
      {state.error ? (
        <p className="text-[var(--color-danger)]" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.ok ? <p role="status">{state.ok}</p> : null}
      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Request a person-designed card"}
      </button>
    </form>
  );
}
