"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { cardEditorSchema, designRequestSchema } from "@/lib/validation";
import { logEvent } from "@/lib/log";
import { storeUpload } from "@/lib/storage";
import { slugify } from "@/lib/slug";

export type FormState = { error?: string; ok?: string };

async function ownerCard(cardId: string, userId: string) {
  return prisma.card.findFirst({ where: { id: cardId, userId } });
}

export async function createCardAction(): Promise<void> {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const base = slugify(user.name) || "card";
  let slug = base;
  let n = 1;
  while (await prisma.card.findUnique({ where: { slug } })) {
    n += 1;
    slug = `${base}-${n}`;
  }
  const card = await prisma.card.create({
    data: {
      userId: user.id,
      slug,
      fullName: user.name,
      email: user.email,
    },
  });
  redirect(`/dashboard/cards/${card.id}`);
}

export async function saveCardAction(
  cardId: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const card = await ownerCard(cardId, user.id);
  if (!card) return { error: "Card not found." };

  const parsed = cardEditorSchema.safeParse({
    slug: formData.get("slug"),
    fullName: formData.get("fullName"),
    nameLao: formData.get("nameLao"),
    jobTitle: formData.get("jobTitle"),
    company: formData.get("company"),
    city: formData.get("city"),
    bio: formData.get("bio"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    whatsapp: formData.get("whatsapp"),
    website: formData.get("website"),
    address: formData.get("address"),
    layout: formData.get("layout"),
    brandColor: formData.get("brandColor"),
    inkColor: formData.get("inkColor"),
    surfaceColor: formData.get("surfaceColor"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check the card fields." };
  }

  const slugOwner = await prisma.card.findUnique({
    where: { slug: parsed.data.slug },
  });
  if (slugOwner && slugOwner.id !== card.id) {
    return { error: "That public link is already used. Choose another." };
  }

  let avatarKey = card.avatarKey;
  let bannerKey = card.bannerKey;
  const avatar = formData.get("avatar");
  const banner = formData.get("banner");
  try {
    if (avatar instanceof File && avatar.size > 0) {
      avatarKey = (await storeUpload(avatar, "avatar")).key;
    }
    if (banner instanceof File && banner.size > 0) {
      bannerKey = (await storeUpload(banner, "banner")).key;
    }
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Upload failed." };
  }

  await prisma.card.update({
    where: { id: card.id },
    data: { ...parsed.data, avatarKey, bannerKey },
  });
  revalidatePath(`/card/${parsed.data.slug}`);
  revalidatePath("/dashboard");
  return { ok: "Card saved." };
}

export async function publishCardAction(cardId: string): Promise<void> {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const card = await ownerCard(cardId, user.id);
  if (!card) redirect("/dashboard");
  await prisma.card.update({
    where: { id: card.id },
    data: { isPublished: true },
  });
  logEvent("card.publish", { cardId: card.id, slug: card.slug });
  revalidatePath("/dashboard");
  revalidatePath(`/card/${card.slug}`);
  redirect("/dashboard");
}

export async function unpublishCardAction(cardId: string): Promise<void> {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const card = await ownerCard(cardId, user.id);
  if (!card) redirect("/dashboard");
  await prisma.card.update({
    where: { id: card.id },
    data: { isPublished: false },
  });
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function updateLeadStatusAction(
  leadId: string,
  status: "new" | "contacted" | "customer" | "passed",
): Promise<void> {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const lead = await prisma.lead.findFirst({
    where: { id: leadId, card: { userId: user.id } },
  });
  if (!lead) return;
  await prisma.lead.update({ where: { id: lead.id }, data: { status } });
  revalidatePath("/dashboard/leads");
}

export async function createDesignRequestAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const parsed = designRequestSchema.safeParse({
    notes: formData.get("notes"),
    cardId: formData.get("cardId") || undefined,
  });
  if (!parsed.success) {
    return { error: "Describe the card you want a person to design." };
  }
  await prisma.designRequest.create({
    data: {
      userId: user.id,
      cardId: parsed.data.cardId,
      notes: parsed.data.notes,
    },
  });
  return { ok: "Request sent. The design fee will be confirmed before any work starts." };
}
