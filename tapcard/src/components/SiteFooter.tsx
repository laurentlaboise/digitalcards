import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-[var(--color-ink)] text-white">
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-10 md:grid-cols-2">
        <div>
          <p className="font-heading text-2xl">TapCard / ນາມບັດດິຈິທັລ</p>
          <p className="mt-2 text-sm text-[#d5dbe0]">
            One tap. Every connection. QR cards for shops and small teams.
          </p>
        </div>
        <div className="text-sm text-[#d5dbe0]">
          <p>Laboise eworker Laos enterprise</p>
          <p>Tax ID 275618471000</p>
          <p>20 Rue Samsenthai, Vientiane</p>
          <p>
            WhatsApp{" "}
            <a className="underline" href="https://wa.me/8562055528034">
              +856 20 555 280 34
            </a>
          </p>
          <p className="mt-3 flex gap-3">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/get-customers">Ask for a card</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
