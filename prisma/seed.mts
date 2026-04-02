import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("admin123", 12);

  await prisma.user.upsert({
    where: { email: "admin@nff.no" },
    update: {},
    create: {
      email: "admin@nff.no",
      name: "NFF Admin",
      passwordHash,
      role: "admin",
    },
  });

  console.log("Seed complete. Admin user: admin@nff.no / admin123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
