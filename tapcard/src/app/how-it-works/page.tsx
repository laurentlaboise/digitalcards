import { MarketingShell } from "@/components/MarketingShell";
import { messages } from "@/lib/messages";

export const metadata = { title: "How it works" };

export default function HowItWorksPage() {
  return (
    <MarketingShell>
      <article className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-heading text-4xl">How TapCard works</h1>
        <p className="mt-4 text-lg text-[var(--color-muted)]">
          The visitor needs no app and no account. The QR keeps working after you edit the card.
        </p>
        <ol className="mt-8 grid gap-4">
          {messages.steps.map((step, index) => (
            <li key={step.title} className="card-shell p-5">
              <h2 className="font-heading text-2xl">
                {index + 1}. {step.title}
              </h2>
              <p className="mt-2">{step.body}</p>
            </li>
          ))}
        </ol>
      </article>
    </MarketingShell>
  );
}
