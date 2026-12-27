import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser, isOperator } from "@/lib/auth";
import { logoutAction } from "@/app/actions/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  return (
    <div className="min-h-screen">
      <header className="border-b border-[#eadfd6] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <Link href="/dashboard" className="font-heading text-2xl no-underline">
            TapCard
          </Link>
          <nav aria-label="Dashboard" className="flex flex-wrap items-center gap-3 text-sm">
            <Link href="/dashboard">Home</Link>
            <Link href="/dashboard/cards">Cards</Link>
            <Link href="/dashboard/leads">Leads</Link>
            <Link href="/dashboard/billing">Billing</Link>
            <Link href="/dashboard/design">Design request</Link>
            {isOperator(user) ? <Link href="/dashboard/inquiries">Inquiries</Link> : null}
            <form action={logoutAction}>
              <button className="btn btn-ghost" type="submit">
                Log out
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main id="content" className="mx-auto max-w-6xl px-4 py-8">
        {children}
      </main>
    </div>
  );
}
