import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAppUrl } from "@/lib/app-url";
import { generateVCardString, vcardFilename } from "@/lib/vcard";
import { publicCardUrl } from "@/lib/qr";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const card = await prisma.card.findUnique({ where: { slug } });
  if (!card || !card.isPublished) {
    return new NextResponse("Not found", { status: 404 });
  }
  const body = generateVCardString({
    fullName: card.fullName,
    jobTitle: card.jobTitle,
    company: card.company,
    phone: card.phone,
    email: card.email,
    website: card.website,
    address: card.address,
    cardUrl: publicCardUrl(getAppUrl(), card.slug),
  });
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${vcardFilename(card.fullName)}"`,
    },
  });
}
