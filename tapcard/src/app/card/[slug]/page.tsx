import { notFound } from "next/navigation";
import type { Metadata } from "next";
import QRCode from "qrcode";
import { PublicCardView } from "@/components/PublicCardView";
import { prisma } from "@/lib/prisma";
import { getAppUrl } from "@/lib/app-url";
import { qrPayloadForCard } from "@/lib/qr";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lead?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const card = await prisma.card.findUnique({ where: { slug } });
  if (!card || !card.isPublished) {
    return { title: "Card", robots: { index: false, follow: false } };
  }
  return {
    title: `${card.fullName}${card.jobTitle ? ` · ${card.jobTitle}` : ""}`,
    description: `${card.fullName} on TapCard`,
  };
}

export default async function PublicCardPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { lead } = await searchParams;
  const card = await prisma.card.findUnique({ where: { slug } });
  if (!card || !card.isPublished) notFound();

  await prisma.card.update({
    where: { id: card.id },
    data: { viewCount: { increment: 1 } },
  });

  const cardUrl = qrPayloadForCard(getAppUrl(), card.slug);
  const qrSvg = await QRCode.toString(cardUrl, {
    type: "svg",
    margin: 1,
    color: { dark: "#303942", light: "#ffffff" },
  });

  return (
    <main id="content" className="min-h-screen px-3 py-6">
      <PublicCardView
        card={card}
        cardUrl={cardUrl}
        qrSvg={qrSvg}
        leadStatus={lead}
      />
    </main>
  );
}
