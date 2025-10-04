import { PartialType } from "@nestjs/swagger";

export class CreateCocktailDtoWithoutIngredients {
  name: string;
  category: string;
  instructions: string;
  imageUrl: string;
}

export class UpdateCocktailDto extends PartialType(
  CreateCocktailDtoWithoutIngredients,
) {}
