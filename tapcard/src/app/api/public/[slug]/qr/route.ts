import { NextResponse } from "next/server";
import QRCode from "qrcode";
import { prisma } from "@/lib/prisma";
import { getAppUrl } from "@/lib/app-url";
import { qrPayloadForCard } from "@/lib/qr";

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const card = await prisma.card.findUnique({ where: { slug } });
  if (!card || !card.isPublished) {
    return new NextResponse("Not found", { status: 404 });
  }
  const payload = qrPayloadForCard(getAppUrl(), card.slug);
  const url = new URL(request.url);
  const format = url.searchParams.get("format") === "svg" ? "svg" : "png";
  if (format === "svg") {
    const svg = await QRCode.toString(payload, { type: "svg", margin: 1 });
    return new NextResponse(svg, {
      headers: {
        "Content-Type": "image/svg+xml",
        "Content-Disposition": `attachment; filename="${slug}-qr.svg"`,
      },
    });
  }
  const png = await QRCode.toBuffer(payload, { type: "png", width: 640, margin: 1 });
  return new NextResponse(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Content-Disposition": `attachment; filename="${slug}-qr.png"`,
    },
  });
}
