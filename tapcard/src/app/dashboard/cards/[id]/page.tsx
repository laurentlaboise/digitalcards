import { notFound, redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { CardEditor } from "@/components/CardEditor";
import { publishCardAction, unpublishCardAction } from "@/app/actions/cards";
import { getAppUrl } from "@/lib/app-url";
import { qrPayloadForCard } from "@/lib/qr";

export const metadata = { title: "Edit card" };

export default async function EditCardPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const { id } = await params;
  const card = await prisma.card.findFirst({ where: { id, userId: user.id } });
  if (!card) notFound();

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-4xl">Edit card</h1>
          <p className="text-[var(--color-muted)]">
            {card.isPublished ? "Published" : "Draft"} · in-app customization is included
          </p>
        </div>
        {card.isPublished ? (
          <form action={unpublishCardAction.bind(null, card.id)}>
            <button className="btn btn-ghost" type="submit">
              Unpublish
            </button>
          </form>
        ) : (
          <form action={publishCardAction.bind(null, card.id)}>
            <button className="btn btn-brand" type="submit">
              Publish
            </button>
          </form>
        )}
      </div>
      <CardEditor
        card={card}
        cardUrl={qrPayloadForCard(getAppUrl(), card.slug)}
      />
    </div>
  );
}
