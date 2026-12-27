import { redirect } from "next/navigation";
import { getSessionUser, isOperator } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Inquiries" };

export default async function InquiriesPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (!isOperator(user)) redirect("/dashboard");
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });
  const designs = await prisma.designRequest.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-heading text-4xl">Operator desk</h1>
      <h2 className="mt-8 font-heading text-2xl">Shop inquiries</h2>
      {inquiries.length === 0 ? (
        <p className="mt-2">No inquiries yet.</p>
      ) : (
        <ul className="mt-3 grid gap-3">
          {inquiries.map((inquiry) => (
            <li key={inquiry.id} className="card-shell p-4">
              <p className="font-bold">{inquiry.name}</p>
              <p>
                {inquiry.email} {inquiry.phone ? `· ${inquiry.phone}` : ""}
              </p>
              {inquiry.message ? <p className="mt-2">{inquiry.message}</p> : null}
            </li>
          ))}
        </ul>
      )}
      <h2 className="mt-8 font-heading text-2xl">Design requests</h2>
      {designs.length === 0 ? (
        <p className="mt-2">No design requests yet.</p>
      ) : (
        <ul className="mt-3 grid gap-3">
          {designs.map((request) => (
            <li key={request.id} className="card-shell p-4">
              <p className="font-bold">{request.user.email}</p>
              <p className="mt-1">{request.notes}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
