import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { honeypotFilled, leadSchema } from "@/lib/validation";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { logEvent } from "@/lib/log";
import { absoluteAppUrl } from "@/lib/app-url";

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const limited = rateLimit(clientKey(request, "lead"), 12, 10 * 60 * 1000);
  const cardUrl = absoluteAppUrl(`/card/${slug}`);
  if (!limited.ok) {
    cardUrl.searchParams.set("lead", "error");
    return NextResponse.redirect(cardUrl, 303);
  }

  const card = await prisma.card.findUnique({ where: { slug } });
  if (!card || !card.isPublished) {
    return new NextResponse("Not found", { status: 404 });
  }

  const form = await request.formData();
  if (honeypotFilled(form.get("website"))) {
    cardUrl.searchParams.set("lead", "ok");
    return NextResponse.redirect(cardUrl, 303);
  }

  const parsed = leadSchema.safeParse({
    name: form.get("name"),
    email: form.get("email") || undefined,
    phone: form.get("phone") || undefined,
    company: form.get("company") || undefined,
    note: form.get("note") || undefined,
    website: form.get("website") || undefined,
  });
  if (!parsed.success) {
    cardUrl.searchParams.set("lead", "error");
    return NextResponse.redirect(cardUrl, 303);
  }

  await prisma.lead.create({
    data: {
      cardId: card.id,
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      company: parsed.data.company,
      note: parsed.data.note,
    },
  });
  logEvent("lead.created", { cardId: card.id, slug });
  cardUrl.searchParams.set("lead", "ok");
  return NextResponse.redirect(cardUrl, 303);
}
