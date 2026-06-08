import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.college.createMany({
    data: [
      {
        name: "VIT Vellore",
        location: "Tamil Nadu",
        fees: 200000,
        rating: 4.5,
        description: "Top private university"
      },
      {
        name: "SRM University",
        location: "Chennai",
        fees: 180000,
        rating: 4.3,
        description: "Popular engineering college"
      },
      {
        name: "KL University",
        location: "Andhra Pradesh",
        fees: 150000,
        rating: 4.2,
        description: "Private deemed university"
      }
    ]
  });

  console.log("Seeded successfully");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });