import Link from "next/link";
import QRCode from "qrcode";
import { MarketingShell } from "@/components/MarketingShell";
import { getAppUrl } from "@/lib/app-url";
import { messages } from "@/lib/messages";
import { pricingCopy } from "@/lib/pricing";
import { qrPayloadForCard } from "@/lib/qr";

export default async function HomePage() {
  const sampleUrl = qrPayloadForCard(getAppUrl(), "somphone");
  const qrSvg = await QRCode.toString(sampleUrl, {
    type: "svg",
    margin: 1,
    color: { dark: "#303942", light: "#ffffff" },
  });

  return (
    <MarketingShell>
      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-12 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--color-brand-deep)]">
            {messages.tagline}
          </p>
          <h1 className="mt-3 font-heading text-5xl leading-tight">
            {messages.hero.title}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-[var(--color-muted)]">
            {messages.hero.body}
          </p>
          <p className="mt-3 text-lg" lang="lo">
            ແຕະຄັ້ງດຽວ. ເຊື່ອມຕໍ່ທຸກຄົນ.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="btn btn-primary" href="/pricing">
              {messages.hero.ctaYearly}
            </Link>
            <Link className="btn btn-ghost" href="/register">
              {messages.hero.ctaTry}
            </Link>
          </div>
        </div>
        <aside className="card-shell p-6 text-center">
          <p className="font-heading text-xl">{messages.hero.scan}</p>
          <div
            className="mx-auto mt-4 w-48"
            dangerouslySetInnerHTML={{ __html: qrSvg }}
            role="img"
            aria-label={`QR code for ${sampleUrl}`}
          />
          <p className="mt-3 break-all text-sm">{sampleUrl}</p>
          <Link className="btn btn-brand mt-4" href="/card/somphone">
            Open sample card
          </Link>
        </aside>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8">
        <h2 className="font-heading text-3xl">How a shop owner shares</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {messages.steps.map((step, index) => (
            <li key={step.title} className="card-shell p-5">
              <p className="text-sm font-bold text-[var(--color-brand-deep)]">
                Step {index + 1}
              </p>
              <h3 className="mt-2 font-heading text-2xl">{step.title}</h3>
              <p className="mt-2 text-[var(--color-muted)]">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8">
        <div className="card-shell grid gap-6 p-6 md:grid-cols-2">
          <div>
            <p className="text-sm text-[var(--color-muted)]">{pricingCopy.yearlyTitle}</p>
            <p className="font-heading text-5xl">{pricingCopy.yearlyPrice}</p>
            <p className="mt-2">{pricingCopy.yearlyDetail}</p>
            <p className="mt-2 font-bold">{pricingCopy.tryMonth}</p>
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              {pricingCopy.customization}
            </p>
          </div>
          <div className="flex flex-col justify-center gap-3">
            <Link className="btn btn-primary" href="/register">
              Choose yearly
            </Link>
            <p className="text-sm text-[var(--color-muted)]">{pricingCopy.billingOff}</p>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
