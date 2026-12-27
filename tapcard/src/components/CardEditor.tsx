"use client";

import { useActionState, useMemo, useState } from "react";
import { PublicCardView, type PublicCardData } from "./PublicCardView";
import { saveCardAction, type FormState } from "@/app/actions/cards";

type EditorCard = PublicCardData & { id: string };

export function CardEditor({
  card,
  cardUrl,
}: {
  card: EditorCard;
  cardUrl: string;
}) {
  const save = saveCardAction.bind(null, card.id);
  const [state, action, pending] = useActionState(save, {} as FormState);
  const [draft, setDraft] = useState(card);

  const preview = useMemo(() => draft, [draft]);

  function update<K extends keyof EditorCard>(key: K, value: EditorCard[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_390px]">
      <form action={action} className="grid gap-4">
        <label className="field">
          Public link
          <input
            name="slug"
            value={draft.slug}
            onChange={(event) => update("slug", event.target.value)}
            required
          />
        </label>
        <label className="field">
          Full name
          <input
            name="fullName"
            value={draft.fullName}
            onChange={(event) => update("fullName", event.target.value)}
            required
          />
        </label>
        <label className="field">
          Lao name
          <input
            name="nameLao"
            value={draft.nameLao ?? ""}
            onChange={(event) => update("nameLao", event.target.value)}
          />
        </label>
        <label className="field">
          Role
          <input
            name="jobTitle"
            value={draft.jobTitle ?? ""}
            onChange={(event) => update("jobTitle", event.target.value)}
          />
        </label>
        <label className="field">
          Company
          <input
            name="company"
            value={draft.company ?? ""}
            onChange={(event) => update("company", event.target.value)}
          />
        </label>
        <label className="field">
          City
          <input
            name="city"
            value={draft.city ?? ""}
            onChange={(event) => update("city", event.target.value)}
          />
        </label>
        <label className="field">
          Phone
          <input
            name="phone"
            value={draft.phone ?? ""}
            onChange={(event) => update("phone", event.target.value)}
          />
        </label>
        <label className="field">
          Email
          <input
            name="email"
            value={draft.email ?? ""}
            onChange={(event) => update("email", event.target.value)}
          />
        </label>
        <label className="field">
          WhatsApp
          <input
            name="whatsapp"
            value={draft.whatsapp ?? ""}
            onChange={(event) => update("whatsapp", event.target.value)}
          />
        </label>
        <label className="field">
          Website
          <input
            name="website"
            value={draft.website ?? ""}
            onChange={(event) => update("website", event.target.value)}
          />
        </label>
        <label className="field">
          Address
          <input
            name="address"
            value={draft.address ?? ""}
            onChange={(event) => update("address", event.target.value)}
          />
        </label>
        <label className="field">
          Bio
          <textarea
            name="bio"
            value={draft.bio ?? ""}
            onChange={(event) => update("bio", event.target.value)}
          />
        </label>
        <label className="field">
          Layout
          <select
            name="layout"
            value={draft.layout}
            onChange={(event) =>
              update("layout", event.target.value as EditorCard["layout"])
            }
          >
            <option value="centered">Centered</option>
            <option value="left">Left</option>
            <option value="banner">Banner</option>
          </select>
        </label>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="field">
            Brand color
            <input
              type="color"
              name="brandColor"
              value={draft.brandColor}
              onChange={(event) => update("brandColor", event.target.value)}
            />
          </label>
          <label className="field">
            Ink color
            <input
              type="color"
              name="inkColor"
              value={draft.inkColor}
              onChange={(event) => update("inkColor", event.target.value)}
            />
          </label>
          <label className="field">
            Surface color
            <input
              type="color"
              name="surfaceColor"
              value={draft.surfaceColor}
              onChange={(event) => update("surfaceColor", event.target.value)}
            />
          </label>
        </div>
        <label className="field">
          Photo
          <input type="file" name="avatar" accept="image/jpeg,image/png,image/webp" />
        </label>
        <label className="field">
          Banner
          <input type="file" name="banner" accept="image/jpeg,image/png,image/webp" />
        </label>
        {state.error ? (
          <p className="text-[var(--color-danger)]" role="alert">
            {state.error}
          </p>
        ) : null}
        {state.ok ? <p role="status">{state.ok}</p> : null}
        <button className="btn btn-primary" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save card"}
        </button>
      </form>
      <div>
        <p className="mb-3 text-sm text-[var(--color-muted)]">Phone preview</p>
        <PublicCardView
          card={preview}
          cardUrl={cardUrl}
          showLeadForm={false}
          headingLevel="p"
        />
      </div>
    </div>
  );
}
