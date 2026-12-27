import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DesignRequestForm } from "@/components/DesignRequestForm";

export const metadata = { title: "Design request" };

export default async function DesignPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const card = await prisma.card.findFirst({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
  });
  const requests = await prisma.designRequest.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-xl">
      <h1 className="font-heading text-4xl">Person-designed card</h1>
      <p className="mt-3">
        In-app customization is included. A person designing the card is a paid upsell.
        The fee is not set yet, so this request does not charge you.
      </p>
      <DesignRequestForm cardId={card?.id} />
      {requests.length > 0 ? (
        <ul className="mt-8 grid gap-3">
          {requests.map((request) => (
            <li key={request.id} className="card-shell p-4">
              <p className="text-sm capitalize">{request.status}</p>
              <p className="mt-1">{request.notes}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
