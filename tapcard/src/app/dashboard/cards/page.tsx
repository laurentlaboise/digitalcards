import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createCardAction } from "@/app/actions/cards";

export const metadata = { title: "Cards" };

export default async function CardsPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const cards = await prisma.card.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-heading text-4xl">Cards</h1>
        <form action={createCardAction}>
          <button className="btn btn-brand" type="submit">
            Create card
          </button>
        </form>
      </div>
      {cards.length === 0 ? (
        <p className="mt-6">No cards yet. Create one to start.</p>
      ) : (
        <ul className="mt-6 grid gap-3">
          {cards.map((card) => (
            <li key={card.id} className="card-shell flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-heading text-2xl">{card.fullName}</p>
                <p className="text-sm text-[var(--color-muted)]">
                  /card/{card.slug} · {card.isPublished ? "Published" : "Draft"}
                </p>
              </div>
              <Link className="btn btn-ghost" href={`/dashboard/cards/${card.id}`}>
                Edit
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
