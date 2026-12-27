import Link from "next/link";
import { MarketingShell } from "@/components/MarketingShell";
import { pricingCopy } from "@/lib/pricing";

export const metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <MarketingShell>
      <section className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-heading text-4xl">Pricing</h1>
        <p className="mt-3 text-[var(--color-muted)]">
          Yearly customers pay once and renew yearly. There is no standing monthly plan.
        </p>
        <div className="card-shell mt-8 p-6">
          <p className="text-sm text-[var(--color-muted)]">{pricingCopy.yearlyTitle}</p>
          <p className="font-heading text-5xl">{pricingCopy.yearlyPrice}</p>
          <p className="mt-2">{pricingCopy.yearlyDetail}</p>
          <p className="mt-3 text-lg font-bold">{pricingCopy.tryMonth}</p>
          <p className="mt-4">{pricingCopy.customization}</p>
          <Link className="btn btn-primary mt-6" href="/register">
            Choose yearly
          </Link>
          <p className="mt-4 text-sm text-[var(--color-muted)]">{pricingCopy.billingOff}</p>
        </div>
      </section>
    </MarketingShell>
  );
}
