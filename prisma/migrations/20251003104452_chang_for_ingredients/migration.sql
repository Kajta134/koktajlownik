/*
  Warnings:

  - Made the column `percentage` on table `Ingredient` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Ingredient" ALTER COLUMN "percentage" SET NOT NULL,
ALTER COLUMN "percentage" SET DEFAULT 0;
