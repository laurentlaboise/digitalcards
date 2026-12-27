import Link from "next/link";
import QRCode from "qrcode";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getAppUrl } from "@/lib/app-url";
import { qrPayloadForCard } from "@/lib/qr";
import { createCardAction } from "@/app/actions/cards";
import { CopyLinkButton } from "@/components/CopyLinkButton";
import { redirect } from "next/navigation";

export const metadata = { title: "Dashboard" };

export default async function DashboardHomePage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const cards = await prisma.card.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
  });
  const newLeads = await prisma.lead.count({
    where: { status: "new", card: { userId: user.id } },
  });
  const primary = cards.find((card) => card.isPublished) ?? cards[0];
  const cardUrl = primary ? qrPayloadForCard(getAppUrl(), primary.slug) : null;
  const qrSvg =
    primary && cardUrl
      ? await QRCode.toString(cardUrl, {
          type: "svg",
          margin: 1,
          color: { dark: "#303942", light: "#ffffff" },
        })
      : null;

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="font-heading text-4xl">Hello, {user.name}</h1>
        <p className="mt-2 text-[var(--color-muted)]">
          Show the QR first. Visitors do not need an app.
        </p>
      </div>

      {primary && cardUrl && qrSvg ? (
        <section className="card-shell grid gap-6 p-6 md:grid-cols-[220px_1fr]">
          <div
            className="mx-auto w-48"
            dangerouslySetInnerHTML={{ __html: qrSvg }}
            role="img"
            aria-label={`QR code for ${cardUrl}`}
          />
          <div>
            <p className="text-sm text-[var(--color-muted)]">
              {primary.isPublished ? "Published" : "Draft"}
            </p>
            <h2 className="font-heading text-3xl">{primary.fullName}</h2>
            <p className="mt-2 break-all">{cardUrl}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link className="btn btn-brand" href="/dashboard/qr">
                Show QR
              </Link>
              <a className="btn btn-primary" href={`/api/cards/${primary.id}/qr`}>
                Download QR
              </a>
              <CopyLinkButton url={cardUrl} />
              <Link className="btn btn-ghost" href={`/dashboard/cards/${primary.id}`}>
                Edit card
              </Link>
            </div>
            {!primary.isPublished ? (
              <p className="mt-3 text-sm">
                Publish the card before a visitor can open this QR.
              </p>
            ) : null}
          </div>
        </section>
      ) : (
        <section className="card-shell p-6">
          <h2 className="font-heading text-2xl">No card yet</h2>
          <p className="mt-2">Create a card, customize it, then publish.</p>
          <form action={createCardAction} className="mt-4">
            <button className="btn btn-brand" type="submit">
              Create card
            </button>
          </form>
        </section>
      )}

      <section className="grid gap-4 md:grid-cols-3">
        <Link href="/dashboard/leads" className="card-shell p-5 no-underline">
          <p className="text-sm text-[var(--color-muted)]">New leads</p>
          <p className="font-heading text-4xl">{newLeads}</p>
        </Link>
        <Link href="/dashboard/billing" className="card-shell p-5 no-underline">
          <p className="text-sm text-[var(--color-muted)]">Plan</p>
          <p className="font-heading text-3xl capitalize">{user.subscriptionStatus}</p>
        </Link>
        <div className="card-shell p-5">
          <p className="text-sm text-[var(--color-muted)]">Cards</p>
          <p className="font-heading text-4xl">{cards.length}</p>
        </div>
      </section>
    </div>
  );
}
