import { NextResponse } from "next/server";
import QRCode from "qrcode";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getAppUrl } from "@/lib/app-url";
import { qrPayloadForCard } from "@/lib/qr";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Unauthorized", { status: 401 });
  const { id } = await context.params;
  const card = await prisma.card.findFirst({ where: { id, userId: user.id } });
  if (!card) return new NextResponse("Not found", { status: 404 });
  const png = await QRCode.toBuffer(qrPayloadForCard(getAppUrl(), card.slug), {
    type: "png",
    width: 640,
    margin: 1,
  });
  return new NextResponse(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Content-Disposition": `attachment; filename="${card.slug}-qr.png"`,
    },
  });
}
