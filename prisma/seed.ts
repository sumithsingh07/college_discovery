import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.college.deleteMany();

  await prisma.college.createMany({
    data: [
      {
        name: "VIT Vellore",
        location: "Tamil Nadu",
        fees: 200000,
        rating: 4.5,
        description: "Top private university",
        imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585",
      },
      {
        name: "SRM University",
        location: "Chennai",
        fees: 180000,
        rating: 4.3,
        description: "Popular engineering college",
        imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80",
      },
      {
        name: "KL University",
        location: "Andhra Pradesh",
        fees: 150000,
        rating: 4.2,
        description: "Private deemed university",
        imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f",
      },
    ],
  });

  console.log("Seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });