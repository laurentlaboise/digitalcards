import { MarketingShell } from "@/components/MarketingShell";

export const metadata = { title: "Ask for a card" };

export default async function GetCustomersPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string }>;
}) {
  const { sent } = await searchParams;
  return (
    <MarketingShell>
      <section className="mx-auto max-w-md px-4 py-12">
        <h1 className="font-heading text-4xl">Ask for a card</h1>
        <p className="mt-2 text-[var(--color-muted)]">
          Tell TapCard about your shop. An operator will reply.
        </p>
        {sent === "ok" ? <p className="mt-4 font-bold">Thanks. We received your note.</p> : null}
        {sent === "error" ? (
          <p className="mt-4 text-[var(--color-danger)]">Please check the form and try again.</p>
        ) : null}
        <form className="mt-6 grid gap-4" method="post" action="/api/inquiries">
          <div className="hidden" aria-hidden="true">
            <label>
              Company website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label className="field">
            Name
            <input name="name" required />
          </label>
          <label className="field">
            Email
            <input name="email" type="email" required />
          </label>
          <label className="field">
            Phone
            <input name="phone" />
          </label>
          <label className="field">
            Shop or company
            <input name="company" />
          </label>
          <label className="field">
            Message
            <textarea name="message" />
          </label>
          <button className="btn btn-primary" type="submit">
            Send
          </button>
        </form>
      </section>
    </MarketingShell>
  );
}
