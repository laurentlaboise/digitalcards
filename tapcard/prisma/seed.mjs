import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const ownerEmail = process.env.SEED_OWNER_EMAIL ?? "owner@tapcard.local";
  const ownerPassword = process.env.SEED_OWNER_PASSWORD;
  const operatorEmail = process.env.SEED_OPERATOR_EMAIL ?? "operator@tapcard.local";
  const operatorPassword = process.env.SEED_OPERATOR_PASSWORD;
  if (!ownerPassword || !operatorPassword) {
    throw new Error("Set SEED_OWNER_PASSWORD and SEED_OPERATOR_PASSWORD before seeding.");
  }

  const owner = await prisma.user.upsert({
    where: { email: ownerEmail },
    update: {},
    create: {
      email: ownerEmail,
      name: "Somphone Phommachanh",
      passwordHash: await bcrypt.hash(ownerPassword, 12),
      role: "owner",
      subscriptionStatus: "try",
    },
  });

  await prisma.user.upsert({
    where: { email: operatorEmail },
    update: { role: "operator" },
    create: {
      email: operatorEmail,
      name: "TapCard operator",
      passwordHash: await bcrypt.hash(operatorPassword, 12),
      role: "operator",
      subscriptionStatus: "yearly",
    },
  });

  const startsAt = new Date();
  const endsAt = new Date(startsAt.getTime() + 30 * 24 * 60 * 60 * 1000);
  const existingSub = await prisma.subscription.findFirst({
    where: { userId: owner.id },
  });
  if (!existingSub) {
    await prisma.subscription.create({
      data: { userId: owner.id, kind: "try", startsAt, endsAt },
    });
  }

  await prisma.card.upsert({
    where: { slug: "somphone" },
    update: { isPublished: true, userId: owner.id },
    create: {
      userId: owner.id,
      slug: "somphone",
      fullName: "Somphone Phommachanh",
      nameLao: "ສົມພອນ ພົມມະຈັນ",
      jobTitle: "Shop owner",
      company: "Talat Sao stall",
      city: "Vientiane",
      bio: "Scan the QR, save the contact, or send a WhatsApp.",
      email: "somphone@example.test",
      phone: "+8562055550101",
      whatsapp: "+8562055550101",
      address: "Talat Sao, Vientiane",
      website: "https://example.test/somphone",
      layout: "centered",
      brandColor: "#FF5722",
      inkColor: "#303942",
      surfaceColor: "#F7F4EF",
      isPublished: true,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
