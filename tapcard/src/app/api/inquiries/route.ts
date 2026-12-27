import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { honeypotFilled, inquirySchema } from "@/lib/validation";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { absoluteAppUrl } from "@/lib/app-url";

export async function POST(request: Request) {
  const dest = absoluteAppUrl("/get-customers");
  const limited = rateLimit(clientKey(request, "inquiry"), 8, 10 * 60 * 1000);
  if (!limited.ok) {
    dest.searchParams.set("sent", "error");
    return NextResponse.redirect(dest, 303);
  }
  const form = await request.formData();
  if (honeypotFilled(form.get("website"))) {
    dest.searchParams.set("sent", "ok");
    return NextResponse.redirect(dest, 303);
  }
  const parsed = inquirySchema.safeParse({
    name: form.get("name"),
    email: form.get("email"),
    phone: form.get("phone") || undefined,
    company: form.get("company") || undefined,
    message: form.get("message") || undefined,
    website: form.get("website") || undefined,
  });
  if (!parsed.success) {
    dest.searchParams.set("sent", "error");
    return NextResponse.redirect(dest, 303);
  }
  await prisma.inquiry.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      company: parsed.data.company,
      message: parsed.data.message,
    },
  });
  dest.searchParams.set("sent", "ok");
  return NextResponse.redirect(dest, 303);
}
