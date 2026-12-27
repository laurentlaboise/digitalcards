import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { messages } from "@/lib/messages";

export async function SiteHeader() {
  const user = await getSessionUser();
  return (
    <header className="border-b border-[#eadfd6] bg-[var(--color-surface)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="font-heading text-2xl no-underline">
          {messages.brand}
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-3 text-sm">
          <Link href="/how-it-works">{messages.nav.how}</Link>
          <Link href="/pricing">{messages.nav.pricing}</Link>
          {user ? (
            <Link className="btn btn-primary" href="/dashboard">
              {messages.nav.dashboard}
            </Link>
          ) : (
            <>
              <Link href="/login">{messages.nav.login}</Link>
              <Link className="btn btn-brand" href="/register">
                {messages.nav.register}
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
