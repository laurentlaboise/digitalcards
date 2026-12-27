import { MarketingShell } from "@/components/MarketingShell";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <MarketingShell>
      <article className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-heading text-4xl">Privacy</h1>
        <p className="mt-4">
          TapCard stores the account, card, and lead details needed to run the service.
          Public cards show only what the owner publishes. Visitor lead forms are optional.
        </p>
      </article>
    </MarketingShell>
  );
}
