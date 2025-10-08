import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedDatabase() {
  await prisma.cocktail.deleteMany({});
  await prisma.ingredient.deleteMany({});

  const vodka = await prisma.ingredient.create({
    data: {
      id: 1,
      name: "Vodka",
      description: "Clear distilled alcoholic beverage.",
      alcoholic: true,
      percentage: 40,
      imageUrl: "https://example.com/vodka.jpg",
    },
  });

  const orangeJuice = await prisma.ingredient.create({
    data: {
      id: 2,
      name: "Orange Juice",
      description: "Freshly squeezed orange juice.",
      alcoholic: false,
      percentage: 0,
      imageUrl: "https://example.com/orange-juice.jpg",
    },
  });

  await prisma.cocktail.create({
    data: {
      id: 1,
      name: "Screwdriver",
      category: "Classic",
      instructions:
        "Pour vodka into a glass filled with ice, top with orange juice, and stir.",
      alcoholic: true,
      imageUrl: "https://example.com/screwdriver.jpg",
      ingredientCocktail: {
        create: [
          {
            id: 1,
            ingredientId: vodka.id,
            amount: "50ml",
          },
          {
            id: 2,
            ingredientId: orangeJuice.id,
            amount: "100ml",
          },
        ],
      },
    },
  });
}
