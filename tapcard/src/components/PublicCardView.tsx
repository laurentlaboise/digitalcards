import { digitsOnly } from "@/lib/validation";
import { mediaUrl } from "@/lib/media";

export type PublicCardData = {
  slug: string;
  fullName: string;
  nameLao?: string | null;
  jobTitle?: string | null;
  company?: string | null;
  city?: string | null;
  bio?: string | null;
  email?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  website?: string | null;
  address?: string | null;
  avatarKey?: string | null;
  bannerKey?: string | null;
  layout: "centered" | "left" | "banner";
  brandColor: string;
  inkColor: string;
  surfaceColor: string;
  isPublished?: boolean;
};

export function PublicCardView({
  card,
  cardUrl,
  qrSvg,
  showLeadForm = true,
  leadStatus,
  headingLevel = "h1",
}: {
  card: PublicCardData;
  cardUrl: string;
  qrSvg?: string;
  showLeadForm?: boolean;
  leadStatus?: string;
  headingLevel?: "h1" | "p";
}) {
  const Heading = headingLevel;
  const whatsapp = digitsOnly(card.whatsapp || card.phone);
  const align = card.layout === "left" ? "items-start text-left" : "items-center text-center";
  const avatar = mediaUrl(card.avatarKey);
  const banner = mediaUrl(card.bannerKey);

  return (
    <article
      className="mx-auto w-full max-w-[390px] overflow-hidden rounded-[1.6rem] bg-white shadow-xl"
      style={{ color: card.inkColor, background: card.surfaceColor }}
    >
      <div
        className="relative px-5 pb-12 pt-5 text-white"
        style={{
          background: card.brandColor,
          minHeight: card.layout === "banner" ? 160 : 112,
        }}
      >
        {banner ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={banner}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}
        <p className="relative font-heading text-lg">TapCard</p>
      </div>
      <div className={`relative -mt-10 flex flex-col gap-3 px-5 pb-6 ${align}`}>
        <div
          className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 border-white text-2xl font-heading text-white"
          style={{ background: card.brandColor }}
        >
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatar} alt="" className="h-full w-full object-cover" />
          ) : (
            card.fullName.slice(0, 1)
          )}
        </div>
        <div>
          <Heading className="font-heading text-3xl leading-tight">{card.fullName}</Heading>
          {card.nameLao ? (
            <p className="mt-1 text-lg" lang="lo">
              {card.nameLao}
            </p>
          ) : null}
          <p className="mt-1 text-[var(--color-muted)]">
            {[card.jobTitle, card.company, card.city].filter(Boolean).join(" · ")}
          </p>
        </div>
        {card.bio ? <p>{card.bio}</p> : null}
        <div className="grid w-full gap-2">
          {card.phone ? (
            <a className="btn btn-ghost w-full" href={`tel:${card.phone}`}>
              Call
            </a>
          ) : null}
          {card.email ? (
            <a className="btn btn-ghost w-full" href={`mailto:${card.email}`}>
              Email
            </a>
          ) : null}
          {whatsapp ? (
            <a
              className="btn btn-ghost w-full"
              href={`https://wa.me/${whatsapp}`}
            >
              WhatsApp
            </a>
          ) : null}
          <a
            className="btn btn-primary w-full"
            href={`/card/${card.slug}/vcard`}
          >
            Save Contact
          </a>
        </div>
        {card.address || card.website ? (
          <div className="w-full text-sm">
            {card.address ? <p>{card.address}</p> : null}
            {card.website ? (
              <p>
                <a className="underline" href={card.website}>
                  {card.website.replace(/^https?:\/\//, "")}
                </a>
              </p>
            ) : null}
          </div>
        ) : null}
        <section className="w-full rounded-2xl bg-white p-4 text-center">
          <h2 className="font-heading text-xl">Scan to open card</h2>
          {qrSvg ? (
            <div
              className="mx-auto mt-3 w-44"
              dangerouslySetInnerHTML={{ __html: qrSvg }}
              role="img"
              aria-label={`QR code for ${cardUrl}`}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="mx-auto mt-3 h-44 w-44"
              src={`/api/public/${card.slug}/qr`}
              alt={`QR code for ${cardUrl}`}
            />
          )}
          <p className="mt-2 break-all text-sm">{cardUrl}</p>
        </section>
        {showLeadForm ? (
          <section className="w-full rounded-2xl bg-white p-4 text-left">
            <h2 className="font-heading text-xl">Leave your details</h2>
            <p className="mt-1 text-sm text-[var(--color-muted)]">
              Optional. You can skip this and keep the contact.
            </p>
            {leadStatus === "ok" ? (
              <p className="mt-3 font-bold">Thanks. Your details were sent.</p>
            ) : null}
            {leadStatus === "error" ? (
              <p className="mt-3 text-[var(--color-danger)]">
                Please add your name and try again.
              </p>
            ) : null}
            <form
              className="mt-3 grid gap-3"
              method="post"
              action={`/api/public/${card.slug}/lead`}
            >
              <div className="hidden" aria-hidden="true">
                <label>
                  Website
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <label className="field">
                Your name
                <input name="name" required minLength={2} />
              </label>
              <label className="field">
                Phone
                <input name="phone" inputMode="tel" />
              </label>
              <label className="field">
                Email
                <input name="email" type="email" />
              </label>
              <label className="field">
                Note
                <textarea name="note" />
              </label>
              <button className="btn btn-brand" type="submit">
                Send details
              </button>
            </form>
          </section>
        ) : null}
        <p className="text-xs text-[var(--color-muted)]">TapCard · QR card</p>
      </div>
    </article>
  );
}
