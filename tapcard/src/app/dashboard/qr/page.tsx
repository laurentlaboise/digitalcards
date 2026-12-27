import Link from "next/link";
import { redirect } from "next/navigation";
import QRCode from "qrcode";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getAppUrl } from "@/lib/app-url";
import { qrPayloadForCard } from "@/lib/qr";

export const metadata = { title: "Show QR" };

export default async function ShowQrPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const card = await prisma.card.findFirst({
    where: { userId: user.id },
    orderBy: [{ isPublished: "desc" }, { updatedAt: "desc" }],
  });
  if (!card) redirect("/dashboard");
  const cardUrl = qrPayloadForCard(getAppUrl(), card.slug);
  const qrSvg = await QRCode.toString(cardUrl, {
    type: "svg",
    margin: 1,
    width: 320,
    color: { dark: "#111111", light: "#ffffff" },
  });

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center text-center">
      <h1 className="font-heading text-3xl">Show QR</h1>
      <div
        className="mt-6 w-72 rounded-3xl bg-white p-4"
        dangerouslySetInnerHTML={{ __html: qrSvg }}
        role="img"
        aria-label={`QR code for ${cardUrl}`}
      />
      <p className="mt-4 break-all">{cardUrl}</p>
      <Link className="btn btn-ghost mt-6" href="/dashboard">
        Back to dashboard
      </Link>
    </div>
  );
}
