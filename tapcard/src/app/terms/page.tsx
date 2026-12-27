import { MarketingShell } from "@/components/MarketingShell";

export const metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <MarketingShell>
      <article className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-heading text-4xl">Terms</h1>
        <p className="mt-4">
          Yearly membership is $58.20 paid at once and renews yearly. A try month is $9.85.
          Checkout stays off until a billing rail is configured. Password reset mail is not
          switched on until a mail path is named.
        </p>
      </article>
    </MarketingShell>
  );
}
