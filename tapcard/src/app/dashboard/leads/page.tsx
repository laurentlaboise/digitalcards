import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateLeadStatusAction } from "@/app/actions/cards";

export const metadata = { title: "Leads" };

const statuses = ["new", "contacted", "customer", "passed"] as const;

export default async function LeadsPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const leads = await prisma.lead.findMany({
    where: { card: { userId: user.id } },
    include: { card: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-heading text-4xl">Leads</h1>
      {leads.length === 0 ? (
        <p className="mt-4">No leads yet. When a visitor leaves details, they appear here.</p>
      ) : (
        <ul className="mt-6 grid gap-4">
          {leads.map((lead) => (
            <li key={lead.id} className="card-shell p-4">
              <p className="font-heading text-2xl">{lead.name}</p>
              <p className="text-sm text-[var(--color-muted)]">
                {lead.card.fullName} · {lead.status}
              </p>
              <p className="mt-2">
                {[lead.phone, lead.email, lead.company].filter(Boolean).join(" · ")}
              </p>
              {lead.note ? <p className="mt-2">{lead.note}</p> : null}
              <div className="mt-3 flex flex-wrap gap-2">
                {lead.phone ? (
                  <a className="btn btn-ghost" href={`tel:${lead.phone}`}>
                    Call
                  </a>
                ) : null}
                {lead.phone ? (
                  <a
                    className="btn btn-ghost"
                    href={`https://wa.me/${lead.phone.replace(/\D/g, "")}`}
                  >
                    WhatsApp
                  </a>
                ) : null}
                {statuses.map((status) => (
                  <form
                    key={status}
                    action={updateLeadStatusAction.bind(null, lead.id, status)}
                  >
                    <button className="btn btn-ghost" type="submit">
                      Mark {status}
                    </button>
                  </form>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
