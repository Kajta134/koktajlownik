import { PrismaClient } from "@prisma/client";

import { Logger } from "@nestjs/common";

const prisma = new PrismaClient();

async function main() {
  const logger = new Logger("PrismaSeed");
  logger.log("Start seeding...");
  const vodka = await prisma.ingredient.create({
    data: {
      name: "Vodka",
      description: "Neutral spirit made from grains or potatoes.",
      alcoholic: true,
      percentage: 40,
      imageUrl: "https://example.com/vodka.jpg",
    },
  });

  const rum = await prisma.ingredient.create({
    data: {
      name: "White Rum",
      description: "Light rum made from sugarcane or molasses.",
      alcoholic: true,
      percentage: 37,
      imageUrl: "https://example.com/white-rum.jpg",
    },
  });

  const limeJuice = await prisma.ingredient.create({
    data: {
      name: "Lime Juice",
      description: "Freshly squeezed lime juice.",
      alcoholic: false,
      imageUrl: "https://example.com/lime-juice.jpg",
    },
  });

  const sugarSyrup = await prisma.ingredient.create({
    data: {
      name: "Sugar Syrup",
      description: "Simple syrup made from sugar and water.",
      alcoholic: false,
      imageUrl: "https://example.com/sugar-syrup.jpg",
    },
  });

  const mint = await prisma.ingredient.create({
    data: {
      name: "Mint Leaves",
      description: "Fresh mint used for garnishing and flavor.",
      alcoholic: false,
      imageUrl: "https://example.com/mint.jpg",
    },
  });

  const mojito = await prisma.cocktail.create({
    data: {
      name: "Mojito",
      category: "Classic",
      instructions:
        "Muddle mint leaves with sugar syrup and lime juice. Add rum, ice, and top with soda water.",
      alcoholic: true,
      imageUrl: "https://example.com/mojito.jpg",
    },
  });

  const vodkaLime = await prisma.cocktail.create({
    data: {
      name: "Vodka Lime",
      category: "Simple",
      instructions:
        "Shake vodka and lime juice with ice and strain into a glass.",
      alcoholic: true,
      imageUrl: "https://example.com/vodka-lime.jpg",
    },
  });

  await prisma.ingredientCocktail.createMany({
    data: [
      { cocktailId: mojito.id, ingredientId: rum.id, amount: "50ml" },
      { cocktailId: mojito.id, ingredientId: limeJuice.id, amount: "25ml" },
      { cocktailId: mojito.id, ingredientId: sugarSyrup.id, amount: "15ml" },
      { cocktailId: mojito.id, ingredientId: mint.id, amount: "6 leaves" },

      { cocktailId: vodkaLime.id, ingredientId: vodka.id, amount: "50ml" },
      { cocktailId: vodkaLime.id, ingredientId: limeJuice.id, amount: "25ml" },
    ],
  });

  logger.log("Seeding finished.");
}

main()
  .catch((error: unknown) => {
    console.error(error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
