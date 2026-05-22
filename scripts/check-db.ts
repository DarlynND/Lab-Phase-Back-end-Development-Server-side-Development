import { prisma } from "../src/lib/prisma.js";

try {
  await prisma.$queryRaw`SELECT 1`;
  console.log("DB OK");
} catch (e) {
  console.error("DB FAIL:", e);
} finally {
  await prisma.$disconnect();
}
