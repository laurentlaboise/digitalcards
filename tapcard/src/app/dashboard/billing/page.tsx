import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { pricingCopy } from "@/lib/pricing";

export const metadata = { title: "Billing" };

export default async function BillingPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const subscription = await prisma.subscription.findFirst({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-xl">
      <h1 className="font-heading text-4xl">Billing</h1>
      <div className="card-shell mt-6 p-6">
        <p className="text-sm text-[var(--color-muted)]">Current status</p>
        <p className="font-heading text-3xl capitalize">{user.subscriptionStatus}</p>
        {subscription ? (
          <p className="mt-2">
            Period ends {subscription.endsAt.toISOString().slice(0, 10)}
          </p>
        ) : (
          <p className="mt-2">No billing period is recorded yet.</p>
        )}
        <p className="mt-4">{pricingCopy.yearlyDetail}</p>
        <p className="mt-2 font-bold">{pricingCopy.tryMonth}</p>
        <p className="mt-4 text-sm text-[var(--color-muted)]">{pricingCopy.billingOff}</p>
      </div>
    </div>
  );
}
