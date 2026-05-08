import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clear existing categories (optional, for clean seed)
  await prisma.category.deleteMany({});

  // Expense categories
  const expenseCategories = [
    "Moradia",
    "Alimentação",
    "Transporte",
    "Lazer",
    "Outros",
  ];

  // Income categories
  const incomeCategories = ["Salário", "Extra", "Outros"];

  // Create expense categories
  for (const name of expenseCategories) {
    await prisma.category.create({
      data: {
        name,
        type: "EXPENSE",
      },
    });
  }

  // Create income categories
  for (const name of incomeCategories) {
    await prisma.category.create({
      data: {
        name,
        type: "INCOME",
      },
    });
  }

  console.log("Categories seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });