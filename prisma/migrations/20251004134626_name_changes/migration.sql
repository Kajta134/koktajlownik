/*
  Warnings:

  - You are about to drop the column `CreatedAt` on the `Cocktail` table. All the data in the column will be lost.
  - You are about to drop the column `image` on the `Cocktail` table. All the data in the column will be lost.
  - You are about to drop the `IngedientCocktail` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."IngedientCocktail" DROP CONSTRAINT "IngedientCocktail_cocktailId_fkey";

-- DropForeignKey
ALTER TABLE "public"."IngedientCocktail" DROP CONSTRAINT "IngedientCocktail_ingredientId_fkey";

-- AlterTable
ALTER TABLE "Cocktail" DROP COLUMN "CreatedAt",
DROP COLUMN "image",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "imageUrl" TEXT;

-- DropTable
DROP TABLE "public"."IngedientCocktail";

-- CreateTable
CREATE TABLE "IngredientCocktail" (
    "id" SERIAL NOT NULL,
    "cocktailId" INTEGER NOT NULL,
    "ingredientId" INTEGER NOT NULL,
    "amount" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "IngredientCocktail_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "IngredientCocktail_cocktailId_ingredientId_key" ON "IngredientCocktail"("cocktailId", "ingredientId");

-- AddForeignKey
ALTER TABLE "IngredientCocktail" ADD CONSTRAINT "IngredientCocktail_cocktailId_fkey" FOREIGN KEY ("cocktailId") REFERENCES "Cocktail"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IngredientCocktail" ADD CONSTRAINT "IngredientCocktail_ingredientId_fkey" FOREIGN KEY ("ingredientId") REFERENCES "Ingredient"("id") ON DELETE CASCADE ON UPDATE CASCADE;
